import axios from "axios";
import { GRAPH_URL } from "../constants/constants";

export const getGraph = async (contract, accessToken) => {
    const url = GRAPH_URL.replace(":contract", contract);

    const res = await axios.get(url, {
        headers: {
            authorization: `Bearer ${accessToken}`,
        },
    });

    return res.data;
};
