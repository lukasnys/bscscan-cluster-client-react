import { LOCALSTORAGE_RECENTS } from "../constants/constants";

// Recents
export const addRecent = token => {
    const recents = getRecents();
    if (!recents.find(t => t.token_address === token.token_address)) {
        recents.unshift(token);
        saveRecents(recents);
    }
};

export const removeRecent = token => {
    const recents = getRecents();
    saveRecents(recents.filter(recent => recent.token_address !== token.token_address));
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
