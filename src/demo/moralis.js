// Stand-in for the `moralis` SDK in demo mode.
// The demo wallet always has an active Pro subscription.
import { DEMO_WALLET } from "./data";

const inThirtyDays = () => new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

const record = fields => ({ get: key => (typeof fields[key] === "function" ? fields[key]() : fields[key]) });

export const demoUser = {
    ...record({ ethAddress: DEMO_WALLET, sessionToken: "demo-session", usedTrial: true }),
    id: "demo-user",
    fetch: async () => demoUser,
};

const subscription = record({ subscriptionType: 3, subscriptionDate: inThirtyDays, usedTrial: true });

class Query {
    constructor(className) {
        this.className = className;
    }

    equalTo() {
        return this;
    }

    async find() {
        return this.className === "Subscription" ? [subscription] : [];
    }
}

const Moralis = {
    Query,
    Units: { ETH: value => String(value * 1e18) },
    enableWeb3: async () => {},
    start: () => {},
};

export default Moralis;
