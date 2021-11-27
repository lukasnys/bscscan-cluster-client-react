import { LOCALSTORAGE_RECENTS, LOCALSTORAGE_FAVORITES } from "../constants/constants";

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

// Favorites
export const addFavorite = token => {
    const favorites = getFavorites();
    if (!favorites.find(t => t.token_address === token.token_address)) {
        favorites.unshift(token);
        saveFavorites(favorites);
    }
};

export const removeFavorite = token => {
    const favorites = getFavorites();
    saveFavorites(favorites.filter(recent => recent.token_address !== token.token_address));
};

export const getFavorites = () => {
    return JSON.parse(localStorage.getItem(LOCALSTORAGE_FAVORITES)) || [];
};

const saveFavorites = favorites => {
    localStorage.setItem(LOCALSTORAGE_FAVORITES, JSON.stringify(favorites));
};

export const clear = () => {
    localStorage.clear();
};
