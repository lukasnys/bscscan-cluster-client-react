import "./Pricing.scss";

import React, { useEffect, useState } from "react";
import { activateSubscription, activateTrial } from "../services/subscription.service";
import { useLocation, useNavigate } from "react-router-dom";
import { useMoralis, useWeb3Transfer } from "react-moralis";

import ConnectModal from "../components/ConnectModal";
import LoadingModal from "../components/LoadingModal";
import Moralis from "moralis";
import Plan from "../components/Plan";
import ReactModal from "react-modal";
import back from "../assets/back-icon.svg";
import graph from "../assets/graph-full-screen.svg";
import { useAlert } from "react-alert";

const Pricing = () => {
    const { isAuthenticated, user, logout } = useMoralis();
    const alert = useAlert();
    const navigate = useNavigate();
    const location = useLocation();

    const [isMonthly, setIsMonthly] = useState(true);
    const [openConnect, setOpenConnect] = useState(false);
    const [openTransaction, setOpenTransaction] = useState(false);

    const [subscription, setSubscription] = useState();

    const [loading, setLoading] = useState(false);

    let transactionDetails = { type: "monthly", plan: "standard", price: 0.01 };

    const { fetch } = useWeb3Transfer({
        type: "native",
        amount: Moralis.Units.ETH(transactionDetails.price),
        receiver: "0xF34E8aCAcc7dC65989E01DD917359Bd45AAc3B88",
    });

    useEffect(() => {
        Moralis.enableWeb3().catch(err => {});
        if (!user) return;
        fetchSubscription();
    }, [user, isAuthenticated]);

    const fetchSubscription = async () => {
        if(!user || !isAuthenticated) return;
        
        try {
            await user.fetch()
        } catch (err) {
            return logout();
        } 
        
        const query = new Moralis.Query("Subscription");
        query.equalTo("user", user);
        const data = await query.find();

        if (data.length !== 1) return;
        const sub = {
            subType: data[0].get("subscriptionType"),
            subDate: data[0].get("subscriptionDate"),
            usedTrial: data[0].get("usedTrial"),
        };

        if (sub !== subscription) setSubscription(sub);
    };

    const isAfterToday = _date => {
        const date = new Date(_date);
        const today = new Date();
        return today < date;
    };

    const isSubscriptionValid = () => {
        return subscription && subscription.subType !== 0 && isAfterToday(subscription.subDate);
    };

    const transferBnb = async () => {
        await fetchSubscription();
        if (isSubscriptionValid()) return;

        setLoading(true);
        setOpenTransaction(false);

        await fetch({
            onError: err => {
                alert.error("Something wen't wrong, please try again.");
                setLoading(false);
            },
            onSuccess: res => {
                activateSubscription(
                    user.get("sessionToken"),
                    transactionDetails.type,
                    transactionDetails.plan,
                    res.transactionHash
                )
                    .then(async () => {
                        setLoading(false);
                        navigate("/app");
                    })
                    .catch(err => {
                        alert.error(
                            "Something wen't wrong, if your selected plan didn't get activated please contact us directly."
                        );
                    });
            },
        });
    };

    const freeTrialClicked = async () => {
        if (!isAuthenticated) return setOpenConnect(true);

        await fetchSubscription();
        if (subscription && subscription.usedTrial) return;

        try {
            await activateTrial(user.get("sessionToken"));
            navigate("/app");
        } catch (err) {
            alert.error("Something wen't wrong, please try again later.");
        }
    };

    const standardClicked = async () => {
        if (!isAuthenticated) return setOpenConnect(true);

        await fetchSubscription();
        if (isSubscriptionValid()) return;

        transactionDetails = {
            type: isMonthly ? "monthly" : "yearly",
            plan: "standard",
            price: isMonthly ? 0.01 : 0.1,
        };

        setOpenTransaction(true);
    };

    const proClicked = async () => {
        if (!isAuthenticated) return setOpenConnect(true);

        await fetchSubscription();
        if (isSubscriptionValid()) return;

        transactionDetails = { type: isMonthly ? "monthly" : "yearly", plan: "pro", price: isMonthly ? 0.02 : 0.2 };
        setOpenTransaction(true);
    };

    return (
        <>
            <LoadingModal isOpen={loading} />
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
                <h4 className="subtitle">Plan</h4>
                <p>{transactionDetails.plan === "standard" ? "Standard" : "Pro"} plan</p>
                <h4 className="subtitle">Duration</h4>
                <p>1 {transactionDetails.type === "monthly" ? "month" : "year"}</p>
                <h4 className="subtitle">Price</h4>
                <p>{transactionDetails.price}BNB</p>
                <button onClick={() => transferBnb()} className="btn">
                    Start transaction
                </button>
            </ReactModal>

            <div className="pricing-page gradient-background">
                {location && location.pathname === "/pricing" && <img onClick={() => navigate("/")} className="back" src={back} alt="back" />}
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

                <div className="plans-section">
                    <Plan
                        title="Standard"
                        price={isMonthly ? "0.01BNB" : "0.1BNB"}
                        cta="Get standard"
                        onClick={() => standardClicked()}
                        features={["Access to cluster tool"]}
                        subType={2}
                        tag="Most popular"
                        classes="plan--standard"
                        subscription={subscription}
                    />
                    <Plan
                        title="Trial"
                        price="Free"
                        cta="Try for free"
                        onClick={() => freeTrialClicked()}
                        features={["Access to cluster tool", "7 days free trial"]}
                        subType={1}
                        classes="plan--trial"
                        subscription={subscription}
                    />
                    <Plan
                        title="Pro"
                        price={isMonthly ? "0.02BNB" : "0.2BNB"}
                        cta="Go pro!"
                        onClick={() => proClicked()}
                        features={["Access to cluster tool", "Force refresh tokens"]}
                        subType={3}
                        classes="plan--pro"
                        subscription={subscription}
                    />
                </div>
            </div>
        </>
    );
};

export default Pricing;
