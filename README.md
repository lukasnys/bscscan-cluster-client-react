# BscScan Cluster — Client

> Front end for **BscScan Cluster**, a side project I built and ran in late 2021. It found hidden wallet clusters behind BEP-20 tokens on the BNB Smart Chain.
> Back end: [bscscan-cluster-server](https://github.com/lukasnys/bscscan-cluster-server)

**Status:** archived. The app is no longer live and the code is kept here as a portfolio piece.

<!-- TODO: add a screenshot / GIF of the cluster graph here -->

## What it was

Token holder lists on BscScan look like many independent wallets. Often a few of those "holders" are the same person, who has spread their supply across wallets that fund each other.

BscScan Cluster drew a token's top 150 holders as an interactive force-directed graph. Wallets that had sent BNB to each other were linked, so those hidden clusters stood out right away.

## Features

- **Interactive cluster graph** built with D3's force layout:
  - nodes sized by their share of the supply
  - clusters colour-coded
  - drag and zoom
- **Cluster totals.** Click a wallet to see the combined holdings of its whole cluster, which shows how much of the supply one group really controls.
- **Holder and transaction views:** click a wallet to see its links and transfers, with direct links to BscScan.
- **Wallet login** with MetaMask or WalletConnect. No email or password.
- **Crypto-native subscriptions.** Users picked a plan, paid in BNB from their connected wallet, and the server verified the transaction on-chain before it unlocked the app. There was a 7-day free trial, a Standard plan and a Pro plan.
- **Recent tokens**, remembered in the browser for quick switching.
- **Protected routes** that send users without a valid subscription to the pricing page.

## Technical highlights

- **D3 inside React.** React renders the page and D3 draws the graph into its own container. The graph code finds connected components, so each cluster gets its own colour and its holdings are summed.
- **Web3 in the browser.** Wallet login and the BNB payment both go through `react-moralis`. The payment's transaction hash is passed to the back end for verification.
- **Styling migration.** The UI started in plain Sass and moved fully to Tailwind CSS through CRACO, with a custom theme, fonts and entrance animations.

## Tech stack

React 17 · React Router 6 · D3 7 · Tailwind CSS · Sass · Moralis / react-moralis · WalletConnect · Axios · CRACO · deployed as a static SPA on Apache

## Project structure

```
src/
  App.js              Providers (Moralis, alerts) and routes
  pages/              Home, Pricing, Dashboard, Main (graph view), PrivateRoute
  components/         Modals, plan cards, token list
  helpers/graph.js    D3 force-graph rendering
  services/           API calls and localStorage
  constants/          API endpoints
```

## Running it locally

The hosted services it depended on have changed, so it won't fully work today. To get the UI running:

```bash
npm install   # requires Node 14 or 16
npm start     # http://localhost:3000
```
