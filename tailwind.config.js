module.exports = {
    //purge: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
    purge: [],
    darkMode: false, // or 'media' or 'class'
    theme: {
        textColor: theme => ({
            ...theme("colors"),
            primary: "#ff5959",
        }),
        backgroundColor: theme => ({
            ...theme("colors"),
            primary: "#ff5959",
            dark: "#1a1a1a",
            darkHover: "rgba(52, 52, 52)",
        }),
        maxHeight: {
            "3/4": "75%",
        },
        extend: {
            fontFamily: {
                title: ["Montserrat", "system-ui"],
                content: ["Poppins", "system-ui"],
            },
            height: {
                fit: "fit-content",
            },
            maxWidth: {
                "1/2": "50%",
                "6/10": "60%",
                "7/10": "70%",
                "8/10": "80%",
                "9/10": "90%",
            },
            zIndex: {
                "-1": "-1",
            },
            keyframes: {
                fromLeft: {
                    "0%": { transform: "translateX(-100vw)" },
                    "100%": { transform: "translateX(0)" },
                },
                fromRight: {
                    "0%": { transform: "translateX(100vw)" },
                    "100%": { transform: "translateX(0)" },
                },
                fromTop: {
                    "0%": { transform: "translateY(-100vw)" },
                    "100%": { transform: "translateY(0)" },
                },
                fromBottom: {
                    "0%": { transform: "translateY(100vw)" },
                    "100%": { transform: "translateY(0)" },
                },
                fadeIn: {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
            },
            animation: {
                fromLeft: "fromLeft 0.75s cubic-bezier(1, 0, 0, 1)",
                fromRight: "fromRight 0.75s cubic-bezier(1, 0, 0, 1)",
                fromTop: "fromTop 0.75s cubic-bezier(1, 0, 0, 1)",
                fromBottom: "fromBottom 0.75s cubic-bezier(1, 0, 0, 1)",
                fadeIn: "fadeIn 0.75s ease-in-out .25s forwards",
            },
        },
    },
    variants: {
        extend: {},
    },
    plugins: [],
};
