import { LOCALSTORAGE_RECENTS } from "../constants/constants";

export const addRecent = token => {
    console.log("addrecent", token);
    const recents = getRecents();
    console.log();
    if (!recents.find(t => t.token_address === token.token_address)) {
        recents.push(token);
        saveRecents(recents);
    }
};

export const getRecents = () => {
    return JSON.parse(localStorage.getItem(LOCALSTORAGE_RECENTS)) || [];
};

const saveRecents = recents => {
    localStorage.setItem(LOCALSTORAGE_RECENTS, JSON.stringify(recents));
};

export const clear = () => {
    localStorage.clear();
};
