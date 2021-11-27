import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.scss";

import { getGraph } from "../services/graph.service";
import { getRecents, addRecent, removeRecent, getFavorites, removeFavorite } from "../services/localstorage.service";
import { UserContext } from "../context/user.context";
import Tokens from "../components/Tokens";

const Dashboard = () => {
    const { accessToken } = useContext(UserContext);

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

    const getGraphNavigate = (contract, accessToken) => {
        setLoading(true);

        getGraph(contract, accessToken)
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
                console.log(err.response);
                setContractError("Invalid Token Address!");
            });
    };

    const selectToken = token => {
        getGraphNavigate(token.token_address, accessToken);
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

        getGraphNavigate(contract, accessToken);
    };

    const changeContract = contract => {
        setContractError("");
        setContract(contract);
    };

    return (
        <div className="dashboard-page gradient-background">
            <h1>Dashboard</h1>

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
                            <input className="btn" type="submit" value="Search" />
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

            {!!favorites.length && (
                <div className="section">
                    <h2>Favorites</h2>

                    <Tokens tokens={favorites} onClick={token => selectToken(token)} onDelete={token => deleteFavorite(token)} />
                </div>
            )}

            <div className="section">
                <h2>Recent Searches</h2>

                <Tokens
                    nothingText="Nothing to see here, visit a token to get started!"
                    tokens={recents}
                    onClick={token => selectToken(token)}
                    onDelete={token => deleteRecent(token)}
                />
            </div>
        </div>
    );
};

export default Dashboard;
