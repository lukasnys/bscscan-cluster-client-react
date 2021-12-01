// AUTH API
// const BASE_URL = "https://bscscan-cluster.xyz";
const BASE_URL = "http://localhost";
export const LOGIN_URL = BASE_URL + ":5555/login";
export const LOGOUT_URL = BASE_URL + ":5555/logout";
export const SIGNUP_URL = BASE_URL + ":5555/register";
export const REFRESH_URL = BASE_URL + ":5555/token";
export const FORGOT_PASSWORD_URL = BASE_URL + ":5555/reset-password";

// API
export const HOLDERS_URL = BASE_URL + ":4444/holders/:contract";
export const GRAPH_URL = BASE_URL + ":4444/holders/graph/:contract";

export const ACCESS_TOKEN_MS = 10 * 60 * 1000;

export const LOCALSTORAGE_RECENTS = "xyz.bscscan-cluster.recents";
export const LOCALSTORAGE_FAVORITES = "xyz.bscscan-cluster.favorites";
