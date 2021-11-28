import React, { useContext, useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router";
import { UserContext } from "../context/user.context";

const PrivateRoute = ({ children }) => {
    const { currentUser } = useContext(UserContext);
    const [loaded, setLoaded] = useState(false);
    const [redirect, setRedirect] = useState(false);

    useEffect(() => {
        if (loaded && !currentUser) setRedirect(true);
        if (!loaded) setLoaded(true);
    }, [currentUser, loaded]);

    return (redirect ? <Navigate to="/login" /> : <Outlet/> );
};

export default PrivateRoute;
