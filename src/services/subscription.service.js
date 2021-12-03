import axios from "axios";
import { SUBSCRIPTION_URL, TRIAL_URL } from "../constants/constants";

export const activateTrial = sessionId => {
    return axios.post(
        TRIAL_URL,
        {},
        {
            headers: {
                Session: sessionId,
            },
        }
    );
};

export const activateSubscription = (sessionId, type, plan, transaction) => {
    return axios.post(
        SUBSCRIPTION_URL,
        {
            type,
            plan,
            transaction,
        },
        {
            headers: {
                Session: sessionId,
            },
        }
    );
};
