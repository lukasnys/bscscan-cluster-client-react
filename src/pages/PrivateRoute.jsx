import React, { useContext, useEffect, useState } from "react";
import { Route, Navigate, Outlet } from "react-router";
import { UserContext } from "../context/user.context";

const PrivateRoute = ({ children, ...rest }) => {
    const { currentUser } = useContext(UserContext);
    const [loaded, setLoaded] = useState(false);
    const [redirect, setRedirect] = useState(false);

    useEffect(() => {
        if (loaded && !currentUser) setRedirect(true);
        if (!loaded) setLoaded(true);
    }, [currentUser]);

    return (redirect ? <Navigate to="/login" /> : <Outlet/> );
};

export default PrivateRoute;
