import React, { useEffect, useState } from "react";
import { useMoralis } from "react-moralis";
import { Navigate, Outlet } from "react-router";

const PrivateRoute = () => {
    const {isAuthenticated, user} = useMoralis();

    const [loaded, setLoaded] = useState(false)

    useEffect(() => {
        setLoaded(true);
    }, [isAuthenticated])

    return (isAuthenticated ? <Outlet/> : (loaded && <Navigate to="/" />) );
};

export default PrivateRoute;
