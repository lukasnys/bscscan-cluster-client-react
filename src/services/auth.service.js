import axios from "axios";
import * as constants from "../constants/constants";

const login = async (username, password) => {
    const res = await axios.post(
        constants.LOGIN_URL,
        { username, password },
        {
            headers: {
                "Content-Type": "application/json",
            },
            withCredentials: true,
        }
    );

    return res.data;
};

const signup = async (username, email, password) => {
    const res = await axios.post(
        constants.SIGNUP_URL,
        { username, email, password },
        {
            headers: {
                "Content-Type": "application/json",
            },
            withCredentials: true,
        }
    );

    return res.data;
};

const refreshToken = async () => {
    try {
        const res = await axios.post(
            constants.REFRESH_URL,
            {},
            {
                withCredentials: true,
            }
        );

        setTimeout(async () => {
            return await refreshToken();
        }, (5 * 60 * 1000) / 2);

        return res.data;
    } catch (err) {
        throw err;
    }
};

export { login, signup, refreshToken };
