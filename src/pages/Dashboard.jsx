import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.scss";

const Dashboard = () => {
    const [contract, setContract] = useState('');

    const navigate = useNavigate();

    const onSubmit = e => {
        e.preventDefault();

        const url = "/app/" + contract;
        
        navigate(url)
    };

    return (
        <div className="dashboard-page gradient-background">
            <h1>Dashboard</h1>

            <form onSubmit={onSubmit}>
                <div className="form-element">
                    <label htmlFor="contract" className="form-label">
                        Token Contract
                    </label>
                    <div className="find-container">
                        <input value={contract} onChange={(e) => setContract(e.target.value)} type="text" className="form-control" name="contract" id="contract" />
                        <input className="btn" type="submit" value="Search" />
                    </div>
                </div>
            </form>
        </div>
    );
};

export default Dashboard;
