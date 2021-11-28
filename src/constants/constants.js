// AUTH API
export const LOGIN_URL = "http://localhost:5555/login";
export const LOGOUT_URL = "http://localhost:5555/logout";
export const SIGNUP_URL = "http://localhost:5555/register";
export const REFRESH_URL = "http://localhost:5555/token";

// API
export const HOLDERS_URL = "http://localhost:4444/holders/:contract";
export const GRAPH_URL = "http://localhost:4444/holders/graph/:contract";

export const ACCESS_TOKEN_MS = 10 * 60 * 1000;

export const LOCALSTORAGE_RECENTS = "xyz.bscscan-cluster.recents";
export const LOCALSTORAGE_FAVORITES = "xyz.bscscan-cluster.favorites";
