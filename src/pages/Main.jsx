import "./Main.scss";

import { NavLink, useLocation } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { addRecent, removeRecent } from "../services/localstorage.service";
import { useNavigate, useParams } from "react-router";

import LoadingModal from "../components/LoadingModal";
import Moralis from "moralis";
import ReactModal from "react-modal";
import back from "../assets/back-icon.svg";
import bscscan from "../assets/bscscan-logo.svg";
import close from "../assets/close.svg";
import drawGraph from "../helpers/graph";
import { getGraph } from "../services/graph.service";
import refresh from "../assets/refresh.svg";
import { useAlert } from "react-alert";
import { useMoralis } from "react-moralis";

const Main = () => {
    const { isAuthenticated, user } = useMoralis();
    const alert = useAlert();

    const { contract } = useParams();
    const location = useLocation();

    const [token, setToken] = useState();
    const [wallet, setWallet] = useState();

    const [graph, setGraph] = useState({});

    const [loading, setLoading] = useState(false);
    const [openTokenInformation, setOpenTokenInformation] = useState(false);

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

    const shortenText = (text, n, offset = 3) => {
        if (text.length < n + offset) return text;
        return text.substring(0, n - offset) + "..." + text.substring(text.length - offset, text.length);
    };

    const getDateString = _date => {
        const date = new Date(_date);
        return date.getFullYear() + "-" + (date.getMonth() + (1 % 12)) + "-" + date.getDate();
    };

    const selectCluster = (event, node, cluster) => {
        removeActiveClasses();

        event.target.classList.add("active");

        setWallet(node);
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
        drawGraph({ holders: realHolders, links }, selectCluster);
    };

    useEffect(() => {
        if (!isAuthenticated) return;

        if (location.state) {
            // Passed from dashboard
            const { token, holders, links } = location.state;

            drawGraphAndSetData(token, holders, links);

            return;
        }

        setLoading(true);

        getGraphAndSetData();
    }, [isAuthenticated, contract, location.state]);

    return (
        <div className="main-page gradient-background-circle">
            <LoadingModal isOpen={loading} />

            {!!token && (
                <ReactModal
                    onRequestClose={() => setOpenTokenInformation(false)}
                    overlayClassName="modal-overlay"
                    className="modal-content main-token-modal-content"
                    isOpen={openTokenInformation}
                >
                    <h1 className="token-title">{token.name}</h1>
                    <h2>{token.symbol}</h2>
                    <h3>Decimals: {token.decimals}</h3>

                    <h4 className="subtitle">Last updated</h4>
                    <h2>{getDateString(token.date_added)}</h2>

                    {!!graph && !!graph.links && (
                        <>
                            <h4 className="subtitle">Number of links</h4>
                            <h1>{graph.links.length}</h1>
                        </>
                    )}

                    {!!graph && !!graph.holders && (
                        <>
                            <h4 className="subtitle">Hidden wallets</h4>
                            {graph.holders
                                .filter(h => h.name || h.is_contract)
                                .map(holder => (
                                    <a
                                        href={`https://bscscan.com/token/0xaf96a19c2dd4a0f6b077d9481fcc8c9102faa141?a=${holder.holder_address}`}
                                        key={holder.holder_address}
                                    >
                                        {holder.name || shortenText(holder.holder_address, 30)}
                                    </a>
                                ))}
                        </>
                    )}
                </ReactModal>
            )}

            {token && (
                <div className="token-container">
                    <div className="header-container">
                        <NavLink to=".." className="container icon-container">
                            <img src={back} alt="Back" />
                        </NavLink>
                        <div
                            onClick={() => {
                                setOpenTokenInformation(true);
                            }}
                            className="container text-container"
                        >
                            <h2>{token.name}</h2>
                        </div>

                        <a
                            className="container icon-container"
                            href={`https://bscscan.com/token/${token.token_address}`}
                            rel="noopener noreferrer"
                            target="_blank"
                        >
                            <img src={bscscan} alt="bscscan-logo" />
                        </a>

                        <span onClick={() => forceRefresh()} className="container icon-container">
                            <img src={refresh} alt="Force refresh" />
                        </span>
                    </div>

                    {wallet && (
                        <div className="wallet-container">
                            <div className="wallet-header">
                                <h2>Selected wallet</h2>
                                <img src={close} alt="Close" onClick={deselectCluster} />
                            </div>
                            <a
                                target="_blank"
                                rel="noopener noreferrer"
                                href={`https://bscscan.com/token/${token.token_address}?a=${wallet.holder_address}`}
                            >
                                {shortenText(wallet.holder_address, 20)}
                            </a>
                            <p>Percentage: {wallet.percentage.toFixed(2)}%</p>
                            {wallet.cluster_percentage && (
                                <p>Cluster percentage: {wallet.cluster_percentage.toFixed(2)}%</p>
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
