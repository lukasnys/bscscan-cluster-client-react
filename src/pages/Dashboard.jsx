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
        <div className="dashboard-page py-8 px-4 min-h-full gradient-background sm:px-8 md:py-16 md:px-16">
            <LoadingModal isOpen={loading} />

            <div className="flex justify-between items-center mb-16">
                <NavLink to="/" className="cursor-pointer flex items-center gap-4 bg-dark hover:bg-darkHover rounded-xl">
                    <img className="w-12 h-12 p-3" src={backIcon} alt="logout" />
                    <span className="hidden text-lg text-white font-title font-bold uppercase md:inline md:mr-4">Back</span>
                </NavLink>
                <h1 className="text-2xl font-title uppercase font-bold text-center text-white sm:text-3xl md:text-5xl lg:text-6xl">Dashboard</h1>
                <div onClick={logout} className="cursor-pointer flex items-center gap-4 bg-dark hover:bg-darkHover rounded-xl">
                    <span className="hidden text-lg text-white font-title font-bold uppercase md:inline md:ml-4">Logout</span>
                    <img className="w-12 h-12 p-3" src={logoutIcon} alt="logout" />
                </div>
            </div>

            <div className="h-100 flex flex-col gap-16">
                <div className="">
                    <h2 className="text-xl mb-4 font-title uppercase text-white sm:text-2xl md:text-3xl">Search by Token Address</h2>

                    <form onSubmit={onSubmit}>
                        <div>
                            <label htmlFor="contract" className="text-white">
                                Token Contract
                            </label>
                            <div className="flex rounded-xl overflow-hidden">
                                <input
                                    value={contract}
                                    onChange={e => setContract(e.target.value)}
                                    type="text"
                                    className="w-1 flex-grow py-3 px-6 outline-none"
                                    name="contract"
                                    id="contract"
                                />
                                <input
                                    className="cursor-pointer font-title uppercase font-bold text-black bg-primary py-3 px-12 md:px-12"
                                    type="submit"
                                    disabled={loading}
                                    value="Search"
                                />
                            </div>
                        </div>
                    </form>
                </div>

                {!!data && !!data.length && (
                    <div className="">
                        <h2 className="text-xl mb-4 font-title uppercase text-white sm:text-2xl md:text-3xl">Your tokens</h2>

                        <Tokens tokens={data} onClick={token => getGraphNavigate(token.token_address)} />
                    </div>
                )}

                <div className="">
                    <h2 className="text-xl mb-4 font-title uppercase text-white sm:text-2xl md:text-3xl">Recent Searches</h2>

                    <Tokens
                        nothingText="Nothing to see here, visit a token to get started!"
                        tokens={recents}
                        onClick={token => getGraphNavigate(token.token_address)}
                        onDelete={token => deleteRecent(token)}
                    />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
