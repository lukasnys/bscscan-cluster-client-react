// Stand-in for `axios` in demo mode: answers the app's API calls with generated data.
import { generateGraph } from "./data";

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

const GRAPH_ROUTE = /\/holders\/graph\/(force\/)?([^/?#]+)$/;

const get = async url => {
    const match = url.match(GRAPH_ROUTE);
    if (!match) throw Object.assign(new Error("Demo: unknown endpoint " + url), { response: { status: 404 } });

    const [, force, contract] = match;
    await delay(force ? 1800 : 900);

    if (!/^0x[0-9a-f]{40}$/i.test(contract)) {
        // Dashboard.jsx shows its "Invalid Token Address!" alert for this status.
        throw Object.assign(new Error("Demo: invalid address"), { response: { status: 200 } });
    }

    return { status: 200, data: generateGraph(contract) };
};

// Trial and subscription activation always succeed in the demo.
const post = async () => {
    await delay(600);
    return { status: 200, data: "OK" };
};

const demoAxios = { get, post };
export default demoAxios;
