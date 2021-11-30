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

const resetPassword = async email => {
    const res = await axios.post(
        constants.FORGOT_PASSWORD_URL,
        { email },
        {
            headers: {
                "Content-Type": "application/json",
            },
            withCredentials: true,
        }
    );

    return res;
};

const logout = async (setCurrentUser, setAccessToken) => {
    setCurrentUser(null);
    setAccessToken(null);

    await axios.post(
        constants.LOGOUT_URL,
        {},
        {
            withCredentials: true,
        }
    );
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

const refreshToken = async (setCurrentUser, setAccessToken) => {
    axios
        .post(
            constants.REFRESH_URL,
            {},
            {
                withCredentials: true,
            }
        )
        .then(({ data: { user, accessToken } }) => {
            setTimeout(async () => {
                return await refreshToken(setCurrentUser, setAccessToken);
            }, constants.ACCESS_TOKEN_MS / 2);

            setCurrentUser(user);
            setAccessToken(accessToken);
        })
        .catch(err => {
            setCurrentUser(null);
            setAccessToken(null);
        });
};

export { login, logout, resetPassword, signup, refreshToken };
