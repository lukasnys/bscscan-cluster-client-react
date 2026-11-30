// Deterministic mock data for demo mode.
// Every token, holder and wallet address here is randomly generated. None of them are real.

const mulberry32 = seed => () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const hashString = str => {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
    return h >>> 0;
};

const randomAddress = rand => "0x" + Array.from({ length: 40 }, () => Math.floor(rand() * 16).toString(16)).join("");

const round = (n, d = 2) => Math.round(n * 10 ** d) / 10 ** d;

// Hand-tuned showcase tokens. `clusters` = sizes of the wallet groups that fund each other.
export const FEATURED_TOKENS = [
    { name: "Moonshot Inu", symbol: "MSHOT", seed: "moonshot", clusters: [14, 6, 4, 3, 2, 2], topShare: 82 },
    { name: "Nebula Swap", symbol: "NBLA", seed: "nebula", clusters: [5, 4, 3, 2, 2, 2, 2], topShare: 64 },
    { name: "Pixel Pets", symbol: "PXP", seed: "pixelpets", clusters: [9, 9, 3, 2], topShare: 71 },
].map(t => ({ ...t, token_address: randomAddress(mulberry32(hashString("token:" + t.seed))) }));

export const DEMO_WALLET = randomAddress(mulberry32(hashString("demo-wallet")));

const today = () => new Date().toISOString().slice(0, 10);

const makeToken = address => {
    const featured = FEATURED_TOKENS.find(t => t.token_address === address);
    if (featured) return featured;

    // Any other valid address gets a generic, clearly-fake token.
    const rand = mulberry32(hashString(address));
    const clusters = [3 + Math.floor(rand() * 8), 2 + Math.floor(rand() * 4), 2, 2].concat(rand() > 0.5 ? [3] : []);
    return {
        token_address: address,
        name: "Demo Token " + address.slice(2, 6).toUpperCase(),
        symbol: "DEMO",
        clusters,
        topShare: 55 + Math.floor(rand() * 30),
    };
};

export const generateGraph = address => {
    const spec = makeToken(address.toLowerCase());
    const rand = mulberry32(hashString("graph:" + spec.token_address));
    const N = 150;
    const totalSupply = 1e9;

    // Power-law-ish distribution of the top 150 holders' share of supply.
    const weights = Array.from({ length: N }, (_, i) => (1 / Math.pow(i + 1, 0.85)) * (0.75 + 0.5 * rand())).sort((a, b) => b - a);
    const sum = weights.reduce((a, b) => a + b, 0);

    const holders = weights.map((w, i) => {
        const percentage = round((w / sum) * spec.topShare, 4);
        return {
            id: i + 1,
            name: "",
            is_contract: false,
            quantity: round((percentage / 100) * totalSupply, 2),
            percentage,
            holder_address: randomAddress(rand),
        };
    });

    // Labelled / contract wallets are hidden from the graph, as in the real app.
    Object.assign(holders[0], { name: `PancakeSwap V2: ${spec.symbol} 2`, is_contract: true });
    Object.assign(holders[2], { name: "Null Address: 0x000…dEaD", holder_address: "0x000000000000000000000000000000000000dead" });
    holders[6].is_contract = true;
    holders[18 + Math.floor(rand() * 20)].is_contract = true;

    // Shuffle the eligible wallets and carve clusters out of them. The first ("dev") cluster
    // is drawn from the top holders, so it visibly controls a big share of the supply.
    const shuffle = arr => {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(rand() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    };
    const eligible = holders.filter(h => !h.is_contract && !h.name).map(h => h.id);
    const top = shuffle(eligible.filter(id => id <= 45));
    const devCluster = top.slice(0, spec.clusters[0]);
    const pool = devCluster.concat(shuffle(eligible.filter(id => !devCluster.includes(id))));

    const links = new Map();
    const addLink = (a, b) => {
        if (a === b) return;
        const source = Math.min(a, b);
        const target = Math.max(a, b);
        const key = source + "-" + target;
        if (links.has(key)) return;
        const outgoing = rand() < 0.75 ? round(0.05 + rand() * rand() * 12, 3) : 0;
        const incoming = outgoing === 0 || rand() < 0.25 ? round(0.05 + rand() * rand() * 6, 3) : 0;
        links.set(key, { source, target, outgoing, incoming });
    };

    let cursor = 0;
    for (const size of spec.clusters) {
        const members = pool.slice(cursor, cursor + size);
        cursor += size;
        // A funding wallet seeds most members; the rest chain off each other.
        for (let k = 1; k < members.length; k++) {
            const parent = rand() < 0.6 ? members[0] : members[Math.floor(rand() * k)];
            addLink(members[k], parent);
        }
        for (let e = 0; e < Math.floor(size / 3); e++) {
            addLink(members[Math.floor(rand() * size)], members[Math.floor(rand() * size)]);
        }
    }

    const { name, symbol, token_address } = spec;
    return {
        token: { token_address, name, symbol, decimals: 18, date_added: today(), logo: null, visits: 0, featured: false, chain: "bsc" },
        holders,
        links: [...links.values()],
    };
};
