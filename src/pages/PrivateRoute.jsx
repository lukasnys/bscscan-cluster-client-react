import { Navigate, Outlet } from "react-router";
import React, { useEffect, useState } from "react";

import { useMoralis } from "react-moralis";

const PrivateRoute = ({ subscriptionRequired }) => {
    const { isAuthenticated, user } = useMoralis();

    const [loaded, setLoaded] = useState(false);

    const isAfterToday = _date => {
        const date = new Date(_date);
        const today = new Date();
        return today < date;
    };

    useEffect(() => {
        setLoaded(true);
    }, [isAuthenticated]);

    if(!loaded) return <></>;
    if(loaded && !user) return <Navigate to="/" />;

    if (subscriptionRequired) {
        const subType = user.get("subscriptionType");
        const subDate = user.get("subscriptionDate");

        if (subType === 0 || !subDate || !isAfterToday(subDate)) return <Navigate to="/pricing" />;
        else return <Outlet />;

    } else return isAuthenticated ? <Outlet /> : loaded && <Navigate to="/" />;
};

PrivateRoute.defaultProps = {
    subscriptionRequired: true
}

export default PrivateRoute;
