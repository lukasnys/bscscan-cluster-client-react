import "./Dashboard.scss";

import { NavLink, useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { addRecent, getRecents, removeRecent } from "../services/localstorage.service";
import { useERC20Balances, useMoralis } from "react-moralis";

import LoadingModal from "../components/LoadingModal";
import Tokens from "../components/Tokens";
import backIcon from "../assets/back-icon.svg";
import { getGraph } from "../services/graph.service";
import logoutIcon from "../assets/logout.svg";
import { useAlert } from "react-alert";

const Dashboard = () => {
    const alert = useAlert();
    const navigate = useNavigate();

    const { logout, user } = useMoralis();

    const { fetchERC20Balances, data } = useERC20Balances();

    const [loading, setLoading] = useState(false);
    const [contract, setContract] = useState("");

    const [recents, setRecents] = useState([]);

    useEffect(() => setRecents(getRecents()), []);
    useEffect(() => {
        const fetchERCBalances = async () => {
            await user.fetch();
            await fetchERC20Balances({ params: { address: user.get("ethAddress") } });
        };

        if (user) fetchERCBalances();
    }, [user]);

    const getGraphNavigate = contract => {
        setLoading(true);

        getGraph(contract, user.get("sessionToken"))
            .then(data => {
                setLoading(false);

                if (!data) return alert.error("We're currently fetching the data, please try again later.");

                addRecent(data.token);

                navigate("/app/" + contract, {
                    state: data,
                });
            })
            .catch(err => {
                setLoading(false);
                if (!err.response || err.response.status === 500) {
                    alert.error("Something wen't wrong on our side, please try again later.");
                }

                if (err.response && err.response.status === 200) {
                    alert.error("Invalid Token Address!");
                }
            });
    };

    const deleteRecent = token => {
        removeRecent(token);
        setRecents(getRecents());
    };

    const onSubmit = e => {
        e.preventDefault();

        if (!contract) return alert.error("Token Contract is required!");

        getGraphNavigate(contract);
    };

    return (
        <div className="dashboard-page gradient-background">
            <LoadingModal isOpen={loading} />

            <div className="header">
                <NavLink to="/" className="header-btn">
                    <img src={backIcon} alt="logout" />
                    <span>Back</span>
                </NavLink>
                <h1>Dashboard</h1>
                <div
                    onClick={() => {
                        logout();
                    }}
                    className="header-btn"
                >
                    <span>Logout</span>
                    <img src={logoutIcon} alt="logout" />
                </div>
            </div>

            <div className="section">
                <h2>Search by Token Address</h2>

                <form onSubmit={onSubmit}>
                    <div className="form-element">
                        <label htmlFor="contract" className="form-label">
                            Token Contract
                        </label>
                        <div className="find-container">
                            <input
                                value={contract}
                                onChange={e => setContract(e.target.value)}
                                type="text"
                                className="form-control"
                                name="contract"
                                id="contract"
                            />
                            <input className="btn" type="submit" disabled={loading} value="Search" />
                        </div>
                    </div>
                </form>
            </div>

            {!!data && !!data.length && (
                <div className="section">
                    <h2>Your tokens</h2>

                    <Tokens tokens={data} onClick={token => getGraphNavigate(token.token_address)} />
                </div>
            )}

            <div className="section">
                <h2>Recent Searches</h2>

                <Tokens
                    nothingText="Nothing to see here, visit a token to get started!"
                    tokens={recents}
                    onClick={token => getGraphNavigate(token.token_address)}
                    onDelete={token => deleteRecent(token)}
                />
            </div>
        </div>
    );
};

export default Dashboard;
