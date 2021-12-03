const BASE_URL = "https://bscscan-cluster.xyz";
// const BASE_URL = "http://localhost";

// API
export const HOLDERS_URL = BASE_URL + ":4444/holders/:contract";
export const GRAPH_URL = BASE_URL + ":4444/holders/graph/:contract";
export const FORCE_GRAPH_URL = BASE_URL + ":4444/holders/graph/force/:contract";
export const TRIAL_URL = BASE_URL + ":4444/subscription/trial";
export const SUBSCRIPTION_URL = BASE_URL + ":4444/subscription";

export const ACCESS_TOKEN_MS = 10 * 60 * 1000;

export const LOCALSTORAGE_RECENTS = "xyz.bscscan-cluster.recents";
