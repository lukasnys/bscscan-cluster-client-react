import * as d3 from "d3";

const onClickHelper = (event, node, graph, onClick) => {
    // Remove active classes
    d3.select("circle.active").attr("class", "");
    d3.selectAll("line.active").attr("class", "");

    event.target.classList.add("active");

    const visited = [node.id];
    const queue = [node.id];

    while (queue.length !== 0) {
        const current = queue.shift();
        const links = graph.links.filter(link => link.source.id === current || link.target.id === current);

        for (const link of links) {
            const neighbor = link.source.id === current ? link.target.id : link.source.id;
            if (!visited.includes(neighbor)) {
                queue.push(neighbor);
                visited.push(neighbor);
            }
        }
    }

    d3.selectAll("line")
        .filter(link => visited.includes(link.source.id) || visited.includes(link.target.id))
        .attr("class", "active");

    const cluster = graph.holders.filter(h => visited.includes(h.id));

    if (cluster.length !== 1) {
        node.cluster_quantity = cluster.map(h => h.quantity).reduce((prev, curr) => prev + curr);
        node.cluster_percentage = cluster.map(h => h.percentage).reduce((prev, curr) => prev + curr);
    }

    onClick(node);
};

const drawGraph = (graph, onClick) => {
    const holders = graph.holders;
    const connections = graph.links;

    // Map source, target properties => index in holders array instead of to id
    connections.map(c => ({
        source: holders.findIndex(h => h.id === c.source),
        target: holders.findIndex(h => h.id === c.target),
    }));

    const width = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
    const height = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0);

    const zoom = d3.zoom().on("zoom", e => d3.select("g").attr("transform", e.transform));

    const simulation = d3
        .forceSimulation(holders)
        .force(
            "link",
            d3
                .forceLink()
                .id(function (d) {
                    return d.id;
                })
                .links(connections)
        )
        .force("charge", d3.forceManyBody().strength(-30).distanceMax(200))
        .force("center", d3.forceCenter(width / 2, height / 2))
        .force(
            "collision",
            d3.forceCollide().radius(d => d.radius)
        )
        .on("tick", ticked);

    const drag = simulation => {
        function dragstarted(event, d) {
            if (!event.active) simulation.alphaTarget(0.3).restart();
            d.fx = d.x;
            d.fy = d.y;
        }

        function dragged(event, d) {
            d.fx = event.x;
            d.fy = event.y;
        }

        function dragended(event, d) {
            if (!event.active) simulation.alphaTarget(0);
            d.fx = null;
            d.fy = null;
        }

        return d3.drag().on("start", dragstarted).on("drag", dragged).on("end", dragended);
    };

    const svg = d3.select("#dataViz").append("svg").attr("width", width).attr("height", height).call(zoom).append("g");

    const node = svg
        .selectAll("circle")
        .data(holders)
        .enter()
        .append("circle")
        .attr("r", e => 20 * Math.sqrt(e.percentage))
        .attr("fill", "#dd4854")
        .attr("stroke", "#dd4854")
        .call(drag(simulation))
        .on("click", (e, n) => {
            onClickHelper(e, n, graph, onClick);
        })
        .on("mouseover", function () {
            d3.select(this).raise();
        });

    const link = svg.selectAll("line").data(connections).enter().append("line");

    function ticked() {
        link.attr("x1", d => d.source.x)
            .attr("y1", d => d.source.y)
            .attr("x2", d => d.target.x)
            .attr("y2", d => d.target.y);

        node.attr("cx", d => d.x).attr("cy", d => d.y);
    }
};

export default drawGraph;
