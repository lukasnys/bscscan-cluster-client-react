import React, { useState } from "react";
import Moralis from "moralis";
import { useMoralis, useWeb3Transfer } from "react-moralis";
import ReactModal from "react-modal";

import ConnectModal from "../components/ConnectModal";

import "./Pricing.scss";
import graph from "../assets/graph-full-screen.svg";
import { activateTrial } from "../services/subscription.service";

const Pricing = () => {
    Moralis.enableWeb3();   
    const { isAuthenticated, user } = useMoralis();

    const [isMonthly, setIsMonthly] = useState(true);
    const [openConnect, setOpenConnect] = useState(false);

    const [openTransaction, setOpenTransaction] = useState(false);
    const [transactionDetails, setTransactionDetails] = useState({ type: "monthly", plan: "standard", price: 0.01 });

    const { fetch } = useWeb3Transfer({
        type: "native",
        amount: Moralis.Units.ETH(transactionDetails.price),
        receiver: "0xF34E8aCAcc7dC65989E01DD917359Bd45AAc3B88",
    });

    const transferBnb = async () => {
        try {
            await fetch({onError: (err) => console.error(err), onSuccess: (res) => console.log(res)});
        } catch (err) {
            console.error(err)
        }
    };

    const freeTrialClicked = async () => {
        if (!isAuthenticated) return setOpenConnect(true);

        try {
            const res = await activateTrial(user.get("sessionToken"));
            console.log(res);
        } catch (err) {
            console.error(err);
        }
    };

    const standardClicked = () => {
        if (!isAuthenticated) return setOpenConnect(true);
        setTransactionDetails({
            type: isMonthly ? "monthly" : "yearly",
            plan: "standard",
            price: isMonthly ? 0.01 : 0.1,
        });
        setOpenTransaction(true);
    };

    const proClicked = () => {
        if (!isAuthenticated) return setOpenConnect(true);
        setTransactionDetails({ type: isMonthly ? "monthly" : "yearly", plan: "pro", price: isMonthly ? 0.02 : 0.2 });
        setOpenTransaction(true);
    };

    return (
        <>
            <ConnectModal
                isOpen={openConnect}
                setIsOpen={open => setOpenConnect(open)}
                onSuccess={() => {
                    setOpenConnect(false);
                }}
            />

            <ReactModal
                onRequestClose={() => setOpenTransaction(false)}
                isOpen={openTransaction}
                overlayClassName="modal-overlay"
                className="modal-content transaction-modal-content"
            >
                <h2>Transaction details</h2>
                <div>
                    <p>
                        {transactionDetails.plan === "standard" ? "Standard" : "Pro"} plan for 1{" "}
                        {transactionDetails.type === "monthly" ? "month" : "year"}.
                    </p>
                    <p>
                        You'll pay {transactionDetails.price}BNB for 1{" "}
                        {transactionDetails.type === "monthly" ? "month" : "year"} of the{" "}
                        {transactionDetails.plan === "standard" ? "Standard" : "Pro"} plan.
                    </p>
                </div>
                <button onClick={() => transferBnb()} className="btn">
                    Start transaction
                </button>
            </ReactModal>

            <div className="pricing-page gradient-background">
                <img className="graph" src={graph} alt="" />
                <h1 className="title">Pricing</h1>

                <div className="type-select">
                    <div
                        onClick={() => setIsMonthly(true)}
                        className={`type-select__item ${isMonthly ? "active" : ""}`}
                    >
                        Monthly
                    </div>
                    <div
                        onClick={() => setIsMonthly(false)}
                        className={`type-select__item ${!isMonthly ? "active" : ""}`}
                    >
                        Yearly
                    </div>

                    <span>-20%</span>
                </div>

                <div className="plans-section plan--trial">
                    <div className="plan plan--standard">
                        <div className="plan__tag">Most popular</div>
                        <div className="plan__header">
                            <h2>Standard</h2>
                            <h4>{isMonthly ? "0.01BNB" : "0.1BNB"}</h4>
                        </div>
                        <div className="plan__features">
                            <p>Access to cluster tool</p>
                        </div>
                        <div onClick={() => standardClicked()} className="btn plan__button">
                            Get standard
                        </div>
                    </div>

                    <div className="plan plan--trial">
                        <div className="plan__header">
                            <h2>Trial</h2>
                            <h4>Free</h4>
                        </div>
                        <div className="plan__features">
                            <p>Access to cluster tool</p>
                            <p>7 days free trial</p>
                        </div>
                        <div onClick={() => freeTrialClicked()} className="btn plan__button">
                            Try for free
                        </div>
                    </div>

                    <div className="plan plan--pro">
                        <div className="plan__header">
                            <h2>Pro</h2>
                            <h4>{isMonthly ? "0.02BNB" : "0.2BNB"}</h4>
                        </div>
                        <div className="plan__features">
                            <p>Access to cluster tool</p>
                            <p>Force refresh tokens</p>
                        </div>
                        <div onClick={() => proClicked()} className="btn plan__button">
                            Go pro!
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Pricing;
