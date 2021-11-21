import axios from "axios";
import * as constants from "../constants/constants";

const login = async (username, password) => {
    const res = await axios.post(constants.LOGIN_URL, { username, password });

    // Data is access token
    const access_token = res.data;
    console.log(access_token);

    return res.data;
};

const signup = async (username, email, password) => {
    const res = await axios.post(constants.SIGNUP_URL, { username, email, password });

    const access_token = res.data;
    console.log(access_token);

    return res.data;
};

export { login, signup };
