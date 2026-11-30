// Stand-in for `react-moralis` in demo mode: a fake, instantly connected wallet.
import React, { createContext, useCallback, useContext, useMemo, useState } from "react";

import DemoBanner from "./DemoBanner";
import { FEATURED_TOKENS } from "./data";
import { demoUser } from "./moralis";

const STORAGE_KEY = "xyz.bscscan-cluster.demo-logged-out";
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

const storage = {
    isLoggedOut: () => {
        try {
            return sessionStorage.getItem(STORAGE_KEY) === "true";
        } catch {
            return false;
        }
    },
    setLoggedOut: value => {
        try {
            sessionStorage.setItem(STORAGE_KEY, String(value));
        } catch {}
    },
};

const DemoMoralisContext = createContext(null);

export const MoralisProvider = ({ children }) => {
    // Visitors start connected, so they can go straight to the app.
    const [isAuthenticated, setIsAuthenticated] = useState(() => !storage.isLoggedOut());

    const authenticate = useCallback(async (options = {}) => {
        await delay(500);
        storage.setLoggedOut(false);
        setIsAuthenticated(true);
        if (options.onSuccess) options.onSuccess(demoUser);
        return demoUser;
    }, []);

    const logout = useCallback(async () => {
        storage.setLoggedOut(true);
        setIsAuthenticated(false);
    }, []);

    const value = useMemo(
        () => ({
            isAuthenticated,
            isInitialized: true,
            user: isAuthenticated ? demoUser : null,
            authenticate,
            logout,
        }),
        [isAuthenticated, authenticate, logout]
    );

    return (
        <DemoMoralisContext.Provider value={value}>
            {children}
            <DemoBanner />
        </DemoMoralisContext.Provider>
    );
};

export const useMoralis = () => useContext(DemoMoralisContext);

// Pretends the BNB payment went through.
export const useWeb3Transfer = () => {
    const fetch = useCallback(async ({ onSuccess } = {}) => {
        await delay(1200);
        if (onSuccess) onSuccess({ transactionHash: "0xdemo" });
    }, []);
    return { fetch, isFetching: false, error: null };
};

// The demo wallet "holds" the showcase tokens.
export const useERC20Balances = () => {
    const [data, setData] = useState(null);
    const fetchERC20Balances = useCallback(async () => {
        const tokens = FEATURED_TOKENS.map(({ token_address, name, symbol }) => ({ token_address, name, symbol, decimals: 18 }));
        setData(tokens);
        return tokens;
    }, []);
    return { fetchERC20Balances, data };
};
