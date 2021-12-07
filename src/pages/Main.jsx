import "./Main.scss";

import { NavLink, useLocation } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { addRecent, removeRecent } from "../services/localstorage.service";
import { useNavigate, useParams } from "react-router";

import Button from "../components/Button";
import LoadingModal from "../components/LoadingModal";
import Moralis from "moralis";
import ReactModal from "react-modal";
import TokenDetailsModal from "../components/TokenDetailsModal";
import TransactionsModal from "../components/TransactionsModal";
import back from "../assets/back-icon.svg";
import bscscan from "../assets/bscscan-logo.svg";
import close from "../assets/close.svg";
import drawGraph from "../helpers/graph";
import { getGraph } from "../services/graph.service";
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
        setGraph({ holders, links });

        const realHolders = holders.filter(h => !h.is_contract && !h.name);
        drawGraph({ holders: realHolders, links }, node => {
            setWallet(node);
        });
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

    const headerClasses = "cursor-pointer grid place-items-center rounded-xl bg-dark hover:bg-darkHover bg-opacity-90 text-white";

    return (
        <div className="main-page gradient-background-circle">
            <LoadingModal isOpen={loading} />

            {!!token && <TokenDetailsModal graph={graph} token={token} isOpen={openTokenInformation} onRequestClose={() => setOpenTokenInformation(false)} />}

            {!!token && !!graph && !!wallet && (
                <TransactionsModal graph={graph} wallet={wallet} isOpen={openTransactions} onRequestClose={() => setOpenTransactions(false)} />
            )}

            {token && (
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
                            <h2 className="px-6 font-bold text-xl text-white">{token.name}</h2>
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
            )}

            <div id="dataViz"></div>
        </div>
    );
};

export default Main;
