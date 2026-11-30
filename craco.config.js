// craco.config.js
const path = require("path");

// Demo mode (REACT_APP_DEMO=true) swaps the Web3 SDKs and HTTP client for local mocks in src/demo/.
// The app code itself is unchanged; see src/demo/README.md.
const isDemo = process.env.REACT_APP_DEMO === "true";
const demo = file => path.resolve(__dirname, "src/demo", file);

module.exports = {
    style: {
        postcss: {
            plugins: [require("tailwindcss"), require("autoprefixer")],
        },
    },
    webpack: {
        alias: isDemo
            ? {
                  moralis$: demo("moralis.js"),
                  "react-moralis$": demo("react-moralis.jsx"),
                  axios$: demo("axios.js"),
              }
            : {},
    },
};
