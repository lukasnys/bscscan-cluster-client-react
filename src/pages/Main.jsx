import { NavLink, useLocation } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { addRecent, removeRecent } from "../services/localstorage.service";
import drawGraph, { onClickHelper } from "../helpers/graph";
import { useNavigate, useParams } from "react-router";

import Button from "../components/Button";
import LoadingModal from "../components/LoadingModal";
import Moralis from "moralis";
import TokenDetailsModal from "../components/TokenDetailsModal";
import TransactionsModal from "../components/TransactionsModal";
import back from "../assets/back-icon.svg";
import bscscan from "../assets/bscscan-logo.svg";
import close from "../assets/close.svg";
import getColorFromCluster from "../helpers/colors";
import { getGraph } from "../services/graph.service";
import list from "../assets/list.svg";
import menu from "../assets/menu-h.svg";
import refresh from "../assets/refresh.svg";
import { shortenText } from "../helpers/text";
import { useAlert } from "react-alert";
import { useMoralis } from "react-moralis";

const Main = () => {
    const { isAuthenticated, user } = useMoralis();
    const { contract } = useParams();
    const alert = useAlert();
    const location = useLocation();

    const [token, setToken] = useState();
    const [wallet, setWallet] = useState();
    const [graph, setGraph] = useState({});

    const [loading, setLoading] = useState(false);
    const [openTokenInformation, setOpenTokenInformation] = useState(false);
    const [openTransactions, setOpenTransactions] = useState(false);
    const [openWalletList, setopenWalletList] = useState(false);

    const navigate = useNavigate();

    const removeActiveClasses = () => {
        const circles = document.querySelectorAll(".active");
        for (const circle of circles) {
            circle.classList.remove("active");
        }
    };

    const deselectCluster = () => {
        removeActiveClasses();
        setWallet(null);
    };

    const setTokenHelper = token => {
        removeRecent(token);
        addRecent(token);
        setToken(token);
    };

    const forceRefresh = async () => {
        await user.fetch();
        const query = new Moralis.Query("Subscription");
        query.equalTo("user", user);
        const data = await query.find();
        if (data[0].get("subscriptionType") !== 3) return alert.info("This is a PRO feature");

        setLoading(true);
        getGraphAndSetData(true);
    };

    const getGraphAndSetData = (force = false) => {
        setLoading(true);
        getGraph(contract, user.get("sessionToken"), force)
            .then(data => {
                setLoading(false);

                // Someone else is scraping that token
                if (!data) return alert.error("Something wen't wrong, please try again later!");

                if (force) document.querySelector("#dataViz").innerHTML = "";

                const { token, holders, links } = data;

                drawGraphAndSetData(token, holders, links);
            })
            .catch(err => {
                setLoading(false);
                navigate("/app");
            });
    };

    const drawGraphAndSetData = (token, holders, links) => {
        setTokenHelper(token);

        const realHolders = holders.filter(h => !h.is_contract && !h.name);

        const graph = drawGraph({ holders: realHolders, links }, node => {
            setWallet(node);
        });

        const newHolders = holders.map(h => graph.holders.find(ho => ho.id === h.id) || { ...h, cluster: -1 });
        setGraph({ holders: newHolders, links: graph.links });
    };

    const onClickListItem = wallet => {
        if (wallet.name || wallet.is_contract) return;
        onClickHelper(wallet, () => setWallet(wallet));
    };

    useEffect(() => {
        if (!isAuthenticated) return;

        if (location.state) {
            // Passed from dashboard
            const { token, holders, links } = location.state;
            drawGraphAndSetData(token, holders, links);
            return;
        }

        getGraphAndSetData();
    }, [isAuthenticated, location.state]);

    const headerClasses = "cursor-pointer flex justify-center gap-4 items-center rounded-xl bg-dark hover:bg-darkHover bg-opacity-90 text-white";

    return (
        <div className="main-page overflow-hidden gradient-background-circle">
            <LoadingModal isOpen={loading} />

            {!!token && (
                <TokenDetailsModal graph={graph} token={token} isOpen={openTokenInformation} onRequestClose={() => setOpenTokenInformation(false)} />
            )}

            {!!token && !!graph && !!wallet && (
                <TransactionsModal graph={graph} wallet={wallet} isOpen={openTransactions} onRequestClose={() => setOpenTransactions(false)} />
            )}

            {token && (
                <>
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                        <div className="flex gap-2">
                            <NavLink to=".." className={headerClasses}>
                                <img className="w-12 h-12 p-3" src={back} alt="Back" />
                            </NavLink>
                            <div
                                onClick={() => {
                                    setOpenTokenInformation(true);
                                }}
                                className={headerClasses}
                            >
                                <h2 className="hidden sm:inline sm:pl-4 font-bold text-xl text-white">{token.name}</h2>
                                <img className="w-12 h-12 p-3" src={menu} alt="menu" />
                            </div>

                            <a
                                className={headerClasses}
                                href={`https://bscscan.com/token/${token.token_address}`}
                                rel="noopener noreferrer"
                                target="_blank"
                            >
                                <img className="w-12 h-12 p-3" src={bscscan} alt="bscscan-logo" />
                            </a>

                            <span onClick={() => forceRefresh()} className={headerClasses}>
                                <img className="w-12 h-12 p-3" src={refresh} alt="Force refresh" />
                            </span>
                        </div>

                        {wallet && (
                            <div className="px-8 py-6 rounded-2xl bg-dark bg-opacity-90 w-max text-white">
                                <div className="flex justify-between items-center mb-2 gap-4">
                                    <h2 className="text-white whitespace-nowrap font-bold text-xl">Selected wallet</h2>
                                    <img className="w-8 h-8 p-2 cursor-pointer" src={close} alt="Close" onClick={deselectCluster} />
                                </div>
                                <a
                                    className="text-white text-opacity-75 hover:underline"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    href={`https://bscscan.com/token/${token.token_address}?a=${wallet.holder_address}`}
                                >
                                    {shortenText(wallet.holder_address, 16)}
                                </a>
                                <p className="text-white text-opacity-75">Percentage: {wallet.percentage.toFixed(2)}%</p>
                                {wallet.cluster_percentage && (
                                    <>
                                        <p className="text-primary text-opacity-90 font-bold mb-4">
                                            Cluster percentage: {wallet.cluster_percentage.toFixed(2)}%
                                        </p>
                                        <Button
                                            onClick={() => {
                                                setOpenTransactions(true);
                                            }}
                                            text="View transactions"
                                        />
                                    </>
                                )}
                            </div>
                        )}
                    </div>

                    {openWalletList ? (
                        <div className="absolute top-0 overflow-y-scroll scrollbar right-0 bottom-0 bg-dark shadow py-4 rounded-lg flex flex-col">
                            <div className="flex justify-between items-center">
                                <h3 className="text-white text-lg font-bold font-title uppercase px-4 py-2">Wallet list</h3>
                                <img onClick={() => setopenWalletList(false)} src={close} alt="close" className="w-12 h-12 p-4 cursor-pointer" />
                            </div>
                            {graph &&
                                graph.holders.map(holder => (
                                    <div
                                        onClick={() => onClickListItem(holder)}
                                        className={`px-4 py-2 flex justify-between items-center gap-8 font-mono text-white ${
                                            (holder.name || holder.is_contract) ? "text-opacity-60" : "text-opacity-90 cursor-pointer hover:bg-darkHover"
                                        }`}
                                    >
                                        <span>
                                            #{holder.id}{" "}
                                            {!holder.name && !holder.is_contract ? (
                                                <div
                                                    style={{
                                                        backgroundColor: getColorFromCluster(holder.cluster) + "33",
                                                        borderColor: getColorFromCluster(holder.cluster),
                                                    }}
                                                    className="inline-block border-2 rounded-full w-3 h-3"
                                                ></div>
                                            ) : (
                                                <div className="w-3 inline-block"></div>
                                            )}{" "}
                                            {shortenText(holder.holder_address)}
                                        </span>
                                        <span>{holder.percentage.toFixed(2)}%</span>
                                    </div>
                                ))}
                        </div>
                    ) : (
                        <div
                            onClick={() => {
                                setopenWalletList(true);
                            }}
                            className={`absolute top-4 right-4 ${headerClasses} sm:pl-4`}
                        >
                            <span className="hidden sm:inline text-white font-bold font-title uppercase">Wallet list</span>
                            <img className="w-12 h-12 p-3" src={list} alt="Back" />
                        </div>
                    )}
                </>
            )}

            <div id="dataViz"></div>
        </div>
    );
};

export default Main;
