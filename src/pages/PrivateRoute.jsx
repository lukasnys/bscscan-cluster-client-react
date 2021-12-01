import React from "react";
import { useMoralis } from "react-moralis";
import { Navigate, Outlet } from "react-router";

const PrivateRoute = () => {
    const {isAuthenticated} = useMoralis();
    return (!isAuthenticated ? <Navigate to="/" /> : <Outlet/> );
};

export default PrivateRoute;
