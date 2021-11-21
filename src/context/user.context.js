import React, { createContext, useEffect, useState } from "react";
import { refreshToken } from "../services/auth.service";

export const UserContext = createContext();

const UserProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [accessToken, setAccessToken] = useState(null);

    useEffect(() => {
        refreshToken().then(({ user, accessToken }) => {
            setCurrentUser(user);
            setAccessToken(accessToken);
        });
    }, []);

    return <UserContext.Provider value={{ currentUser, setCurrentUser, accessToken, setAccessToken }}>{children}</UserContext.Provider>;
};

export default UserProvider;
