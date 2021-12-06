module.exports = {
    purge: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
    darkMode: false, // or 'media' or 'class'
    theme: {
        fontFamily: {
            title: ["Montserrat", "system-ui"],
            content: ["Poppins", "system-ui"],
        },
        extend: {},
    },
    variants: {
        extend: {},
    },
    plugins: [],
};
