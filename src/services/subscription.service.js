import axios from "axios";
import { TRIAL_URL } from "../constants/constants";

export const activateTrial = async sessionId => {
    const res = await axios.post(
        TRIAL_URL,
        {},
        {
            headers: {
                Session: sessionId,
            },
        }
    );

    return res.data;
};
