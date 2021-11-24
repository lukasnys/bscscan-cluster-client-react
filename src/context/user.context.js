import React, { createContext, useEffect, useState } from "react";

import { refreshToken } from "../services/auth.service";

export const UserContext = createContext();

const UserProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(undefined);
    const [accessToken, setAccessToken] = useState(undefined);

    useEffect(() => {
        refreshToken(setCurrentUser, setAccessToken);
    }, []);

    return <UserContext.Provider value={{ currentUser, setCurrentUser, accessToken, setAccessToken }}>{children}</UserContext.Provider>;
};

export default UserProvider;
