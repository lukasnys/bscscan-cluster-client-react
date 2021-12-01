import axios from "axios";
import { GRAPH_URL } from "../constants/constants";

export const getGraph = async (contract, sessionId) => {
    const url = GRAPH_URL.replace(":contract", contract);

    const res = await axios.get(url, {
        headers: {
            Session: sessionId,
        },
    });

    return res.data;
};
