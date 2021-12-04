import { Navigate, Outlet } from "react-router";
import React, { useEffect, useState } from "react";

import Moralis from "moralis";
import { useMoralis } from "react-moralis";

const PrivateRoute = ({ subscriptionRequired }) => {
    const { isAuthenticated, user } = useMoralis();

    const [loaded, setLoaded] = useState(false);
    const [loadingSub, setLoadingSub] = useState(subscriptionRequired);

    const [subscription, setSubscription] = useState();

    const isAfterToday = _date => {
        const date = new Date(_date);
        const today = new Date();
        return today < date;
    };

    useEffect(() => {
        const fetchSubscription = async () => {
            if(!user || !isAuthenticated) return;
            
            await user.fetch();
            const query = new Moralis.Query("Subscription");
            query.equalTo("user", user);
            const data = await query.find();
    
            if (data.length !== 1) return setLoadingSub(false);
            
            setSubscription(data[0]);
            
            setLoadingSub(false);
        }

        setLoaded(true);

        if(!user) return;

        if(subscriptionRequired) fetchSubscription();
        
    }, [isAuthenticated, user, subscriptionRequired]);

    if(!loaded || loadingSub) return <></>;
    if(loaded && !user) return <Navigate to="/" />;

    if (subscriptionRequired) {
        if (!subscription || subscription.get('subscriptionType') === 0 || !isAfterToday(subscription.get('subscriptionDate'))) return <Navigate to="/pricing" />;
        else return <Outlet />;

    } else return isAuthenticated ? <Outlet /> : loaded && <Navigate to="/" />;
};

PrivateRoute.defaultProps = {
    subscriptionRequired: true
}

export default PrivateRoute;
