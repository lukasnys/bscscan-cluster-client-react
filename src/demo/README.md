# Demo mode

A self-contained mock layer, so the app can run as a static site with no back end, no Moralis server and no wallet.

```bash
npm run start:demo   # dev server
npm run build:demo   # static build in build/
```

When `REACT_APP_DEMO=true`, `craco.config.js` points these imports at the files in this folder. The rest of the app is unchanged.

| Import | Replaced by | What it does |
| ------ | ----------- | ------------ |
| `react-moralis` | `react-moralis.jsx` | A demo wallet that starts connected. Logout and reconnect work, and payments always succeed. It also renders the demo banner. |
| `moralis` | `moralis.js` | The demo user always has an active Pro subscription. |
| `axios` | `axios.js` | Answers `/holders/graph/...` with generated data. Subscription calls succeed. |

`data.js` generates holders and links from a seeded random generator, so every token address always gives the same graph. Three showcase tokens are tuned to have clear clusters. Any other valid address gets a generic "Demo Token". **All addresses are random. None of them are real wallets or tokens.**
