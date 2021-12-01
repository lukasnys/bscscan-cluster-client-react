import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useMoralis } from "react-moralis";

import ConnectModal from "../components/ConnectModal";

import "./Home.scss";
import graph from "../assets/graph.svg";
import ReactModal from "react-modal";

ReactModal.setAppElement("#root")

const Home = () => {
    const navigate = useNavigate();
    const { logout, isAuthenticated } = useMoralis();

    const [openConnect, setOpenConnect] = useState(false);

    const onCompleteConnect = () => {
        navigate("/app");
    };

    return (
        <>
            <ConnectModal
                isOpen={openConnect}
                setIsOpen={open => setOpenConnect(open)}
                onSuccess={() => onCompleteConnect()}
            />

            <div className="home-page gradient-background">
                <div className="content-container">
                    <h1>BSC CLUSTER TOOL</h1>
                    <h2>Get insights in BSC BASED CRYPTOCURRENCIES</h2>

                    <h3>
                        The BSC Cluster tool enables you to see the top 150 holders of a specific BSC cryptocurrency. It
                        also shows connections between these holders based on historical BNB transactions.
                    </h3>

                    {!isAuthenticated && (
                        <div className="cta-container">
                            <div onClick={() => setOpenConnect(true)} className="cta">
                                Connect your wallet!
                            </div>
                        </div>
                    )}

                    {!isAuthenticated || (
                        <div className="cta-container">
                            <NavLink className="cta" to="/app">
                                Go to app
                            </NavLink>
                            <span className="loginSpan">
                                Not your wallet?{" "}
                                <span
                                    onClick={() => {
                                        logout();
                                    }}
                                >
                                    Logout
                                </span>{" "}
                                here.
                            </span>
                        </div>
                    )}
                </div>

                <img className="graph" src={graph} alt="graph" />
            </div>
        </>
    );
};

export default Home;
