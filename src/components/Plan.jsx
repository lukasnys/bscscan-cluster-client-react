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

    const tagClasses = "absolute bg-primary py-4 px-8 rounded-full uppercase font-bold whitespace-nowrap -top-7 mx-auto shadow-md left-0 right-0 w-min"

    return (
        <div className={`relative flex flex-col justify-between h-fit bg-dark rounded-3xl shadow-lg opacity-0 animate-fadeIn ${classes} ${hasTag ? "mt-8" : ""}`}>
            {subscription && subscription.subType === subType ? <div className={tagClasses}>Current plan</div> : (!subscription && tag && <div className={tagClasses}>{tag}</div>)}
            <div className={`py-6 px-12 flex justify-between items-center gap-8 border-white border-b-2 ${hasTag ? 'py-8 px-12' : ''}`}>
                <h2 className="font-title uppercase font-bold sm:text-xl">{title}</h2>
                <h4 className="font-title uppercase">{price}</h4>
            </div>
            <div className="m-8 flex flex-col gap-4 text-center uppercase sm:text-lg text-white text-opacity-90">
                {features.map((feature, i) => (
                    <p key={i}>{feature}</p>
                ))}
            </div>
            {(user && isSubscriptionValid()) ||
                (subType === 1 && user && user.get("usedTrial")) || (
                      <div onClick={() => onClick()} className="rounded-b-3xl text-black cursor-pointer text-center font-title uppercase font-bold bg-primary py-4">
                          {cta}
                      </div>
                  )}
        </div>
    );
};

export default Plan;
