import React from "react";
import { useMoralis } from "react-moralis";

const Plan = ({ title, price, features, tag, cta, subType, onClick, classes, subscription }) => {
    const { user } = useMoralis();

    const isAfterToday = _date => {
        const date = new Date(_date);
        const today = new Date();
        return today < date;
    };

    const isSubscriptionValid = () => {
        return subscription && subscription.subType !== 0 && isAfterToday(subscription.subDate);
    };

    const hasTag = (subscription && subscription.subType === subType) || (!subscription && tag);

    return (
        <div className={`plan ${classes} ${hasTag ? "tag" : ""}`}>
            {subscription && subscription.subType === subType ? <div className="plan__tag">Current plan</div> : (!subscription && tag && <div className="plan__tag">{tag}</div>)}
            <div className="plan__header">
                <h2>{title}</h2>
                <h4>{price}</h4>
            </div>
            <div className="plan__features">
                {features.map((feature, i) => (
                    <p key={i}>{feature}</p>
                ))}
            </div>
            {(user && isSubscriptionValid()) ||
                (subType === 1 && user && user.get("usedTrial")) || (
                      <div onClick={() => onClick()} className="btn plan__button">
                          {cta}
                      </div>
                  )}
        </div>
    );
};

export default Plan;
