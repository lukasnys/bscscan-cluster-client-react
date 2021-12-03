import React from "react";
import { useMoralis } from "react-moralis";

const Plan = ({ title, price, features, mostPopular, cta, subType, onClick, classes }) => {
    const { user } = useMoralis();

    const isAfterToday = _date => {
        const date = new Date(_date);
        const today = new Date();
        return today < date;
    };

    const isSubscriptionValid = _user => {
        return _user.get("subscriptionType") !== 0 && isAfterToday(_user.get("subscriptionDate"));
    };

    return (
        <div className={`plan ${classes}`}>
            {mostPopular && <div className="plan__tag">Most popular</div>}
            <div className="plan__header">
                <h2>{title}</h2>
                <h4>{price}</h4>
            </div>
            <div className="plan__features">
                {features.map((feature, i) => (
                    <p key={i}>{feature}</p>
                ))}
            </div>
            {user && isSubscriptionValid(user)
                ? user.get("subscriptionType") === subType && (
                      <div className="plan__button plan__button--selected">Current plan</div>
                  )
                : (subType === 1 && user && user.get("usedTrial")) || (
                      <div onClick={() => onClick()} className="btn plan__button">
                          {cta}
                      </div>
                  )}
        </div>
    );
};

export default Plan;
