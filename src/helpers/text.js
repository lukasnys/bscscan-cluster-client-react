export const shortenText = (text, n = 12, offset = 4) => {
    if (text.length < n + offset) return text;
    return text.substring(0, n - offset) + "..." + text.substring(text.length - offset, text.length);
};
