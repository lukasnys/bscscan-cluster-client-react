import { FORCE_GRAPH_URL, GRAPH_URL } from "../constants/constants";

import axios from "axios";

export const getGraph = (contract, sessionId, force = false) => {
    if (force) return forceGetGraphUtil(contract, sessionId);
    else return getGraphUtil(contract, sessionId);
};

const getGraphUtil = async (contract, sessionId) => {
    const url = GRAPH_URL.replace(":contract", contract);

    const res = await axios.get(url, {
        headers: {
            Session: sessionId,
        },
    });

    return res.data;
};

const forceGetGraphUtil = async (contract, sessionId) => {
    const url = FORCE_GRAPH_URL.replace(":contract", contract);

    const res = await axios.get(url, {
        headers: {
            Session: sessionId,
        },
    });

    return res.data;
};
