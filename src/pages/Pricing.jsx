import React, { useEffect, useState } from "react";
import { activateSubscription, activateTrial } from "../services/subscription.service";
import { useLocation, useNavigate } from "react-router-dom";
import { useMoralis, useWeb3Transfer } from "react-moralis";

import Button from "../components/Button";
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
        if(!user || !isAuthenticated) {
            if(subscription) setSubscription();
        };
        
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
                className="modal-content text-center "
            >
                <h2 className="text-xl font-bold uppercase font-title mb-4">Transaction details</h2>
                <h4 className="text-lg uppercase text-primary">Plan</h4>
                <p className="text-white text-md text-opacity-90 mb-2">{transactionDetails.plan === "standard" ? "Standard" : "Pro"} plan</p>
                <h4 className="text-lg uppercase text-primary">Duration</h4>
                <p className="text-white text-md text-opacity-90 mb-2">1 {transactionDetails.type === "monthly" ? "month" : "year"}</p>
                <h4 className="text-lg uppercase text-primary">Price</h4>
                <p className="text-white text-md text-opacity-90 mb-4">{transactionDetails.price}BNB</p>
                
                <Button onClick={() => transferBnb()} text="Start transaction" />
            </ReactModal>

            <div className="pricing-page relative z-0 py-16 px-8 text-white min-h-full gradient-background">
                {location && location.pathname === "/pricing" && <img onClick={() => navigate("/")} className="w-12 h-12 p-3 cursor-pointer" src={back} alt="back" />}
                <img className="absolute -z-1 top-0 left-0 right-0 bottom-0 w-full h-full object-cover opacity-10" src={graph} alt="" />
                <h1 className="text-6xl font-title uppercase font-bold text-center mb-16 text-white">Pricing</h1>

                <div className="shadow-md z-5 relative bg-dark grid grid-cols-2 max-w-lg mx-auto mb-16 rounded-full">
                    <div
                        onClick={() => setIsMonthly(true)}
                        className={`cursor-pointer font-title uppercase text-center rounded-l-full py-4 px-8 sm:text-xl ${isMonthly ? "bg-primary" : ""}`}
                    >
                        Monthly
                    </div>
                    <div
                        onClick={() => setIsMonthly(false)}
                        className={`cursor-pointer font-title uppercase text-center rounded-r-full py-4 px-8 sm:text-xl ${!isMonthly ? "bg-primary" : ""}`}
                    >
                        Yearly
                    </div>

                    <span className="shadow-md z-10 px-2 py-1 absolute -top-3 -right-6 font-title font-bold text-lg bg-primary rounded-full">-20%</span>
                </div>

                <div className="grid gap-16 lg:grid-cols-3 mx-auto sm:max-w-7/10 md:max-w-1/2 lg:max-w-9/10 2xl:max-w-7/10">
                    <Plan
                        title="Standard"
                        price={isMonthly ? "0.01BNB" : "0.1BNB"}
                        cta="Get standard"
                        onClick={() => standardClicked()}
                        features={["Access to cluster tool"]}
                        subType={2}
                        tag="Most popular"
                        classes="lg:order-2 plan--standard"
                        subscription={subscription}
                    />
                    <Plan
                        title="Trial"
                        price="Free"
                        cta="Try for free"
                        onClick={() => freeTrialClicked()}
                        features={["Access to cluster tool", "7 days free trial"]}
                        subType={1}
                        classes="lg:order-1 lg:mt-20 plan--trial"
                        subscription={subscription}
                    />
                    <Plan
                        title="Pro"
                        price={isMonthly ? "0.02BNB" : "0.2BNB"}
                        cta="Go pro!"
                        onClick={() => proClicked()}
                        features={["Access to cluster tool", "Force refresh tokens"]}
                        subType={3}
                        classes="lg:order-3 lg:mt-20 plan--pro"
                        subscription={subscription}
                    />
                </div>
            </div>
        </>
    );
};

export default Pricing;
