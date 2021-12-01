import React, { useEffect, useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { useERC20Balances, useMoralis } from "react-moralis";

import { getGraph } from "../services/graph.service";
import { getRecents, addRecent, removeRecent, getFavorites, removeFavorite } from "../services/localstorage.service";

import Tokens from "../components/Tokens";
import LoadingModal from "../components/LoadingModal";

import "./Dashboard.scss";
import logoutIcon from '../assets/logout.svg'
import backIcon from '../assets/back-icon.svg'

const Dashboard = () => {
    const { logout, user } = useMoralis();
    const { balances, isLoading, error } = useERC20Balances({chain: "bsc"});

    const [loading, setLoading] = useState(false);
    const [contract, setContract] = useState("");
    const [contractError, setContractError] = useState("");

    const [recents, setRecents] = useState([]);
    const [favorites, setFavorites] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {
        setRecents(getRecents());
        setFavorites(getFavorites());
    }, []);

    const getGraphNavigate = (contract) => {
        setLoading(true);

        getGraph(contract, user.get("sessionToken"))
            .then(data => {
                setLoading(false);

                if (!data) {
                    setContractError("We're currently fetching the data, please try again later.");
                    return;
                }

                addRecent(data.token);

                navigate("/app/" + contract, {
                    state: data,
                });
            })
            .catch(err => {
                setLoading(false);
                if(!err.response || err.response.status === 500) {
                    setContractError("Something wen't wrong on our side, please try again later.")
                }
                
                if(err.response && err.response.status === 200) {
                    setContractError("Invalid Token Address!");
                }
            });
    };
    
    const deleteRecent = token => {
        removeRecent(token);
        setRecents(getRecents());
    };

    const deleteFavorite = token => {
        removeFavorite(token);
        setFavorites(getFavorites());
    };

    const onSubmit = e => {
        e.preventDefault();

        if (!contract) {
            setContractError("Token Contract is required!");
            return;
        }

        getGraphNavigate(contract);
    };

    const changeContract = contract => {
        setContractError("");
        setContract(contract);
    };

    return (
        <div className="dashboard-page gradient-background">
            <LoadingModal isOpen={loading} />

            <div className="header">
                <NavLink to="/" className="header-btn"><img src={backIcon} alt="logout" /><span>Back</span></NavLink>
                <h1>Dashboard</h1>
                <div onClick={() => {logout()}} className="header-btn"><span>Logout</span><img src={logoutIcon} alt="logout" /></div>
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
                                onChange={e => changeContract(e.target.value)}
                                type="text"
                                className="form-control"
                                name="contract"
                                id="contract"
                            />
                            <input className="btn" type="submit" disabled={loading} value="Search" />
                        </div>

                        <span className="error-text">{contractError}</span>
                    </div>
                </form>
            </div>

            {!![].length && (
                <div className="section">
                    <h2>Featured</h2>

                    <Tokens tokens={[]} onClick={() => {}} />
                </div>
            )}

            {!!balances && !!balances.length && (
                <div className="section">
                    <h2>Your tokens</h2>
                    

                </div>
            )}

            {!!favorites.length && (
                <div className="section">
                    <h2>Favorites</h2>

                    <Tokens tokens={favorites} onClick={token => getGraphNavigate(token.token_address)} onDelete={token => deleteFavorite(token)} />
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
