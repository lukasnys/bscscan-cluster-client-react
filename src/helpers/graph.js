import * as d3 from "d3";

class ClusterAssignmentHelper {
    constructor(graph) {
        this.graph = graph;
        this.count = 0;
        this.map = new Map();

        this.getClusterAssignment();
    }

    getClusterAssignment() {
        for (const h of this.graph.holders) {
            if (this.map.has(h.id)) continue;

            const links = this.graph.links.filter(l => l.source === h.id || l.target === h.id);
            if (links.length === 0) this.map.set(h.id, -1);
            else this.BFS_util(h);
        }
    }

    BFS_util(holder) {
        const queue = [holder.id];
        while (queue.length !== 0) {
            const curr = queue.shift();

            if (this.map.has(curr)) continue;
            this.map.set(curr, this.count);

            const links = this.graph.links.filter(l => l.source === curr || l.target === curr);
            for (const link of links) {
                const neighbor = link.source === curr ? link.target : link.source;
                queue.push(neighbor);
            }
        }
        this.count++;
    }
}

const onClickHelper = (event, node, graph, onClick) => {
    // Remove active classes
    d3.select("circle.active").attr("class", "");
    d3.selectAll("line.active").attr("class", "");

    event.target.classList.add("active");

    if (node.cluster === -1) {
        onClick(node);
        return;
    }

    const nodes = [];
    d3.selectAll(`circle[data-cluster="${node.cluster}"]`).each(node => nodes.push(node));
    const nodeIds = nodes.map(n => n.id);

    d3.selectAll("line")
        .filter(link => nodeIds.includes(link.source.id) || nodeIds.includes(link.target.id))
        .attr("class", "active");

    node.cluster_quantity = nodes.map(h => h.quantity).reduce((prev, curr) => prev + curr);
    node.cluster_percentage = nodes.map(h => h.percentage).reduce((prev, curr) => prev + curr);

    onClick(node);
};

const drawGraph = (graph, onClick) => {
    const assignClusterHelper = new ClusterAssignmentHelper(graph);
    const clusterAssignment = assignClusterHelper.map;

    const holders = graph.holders.map(h => ({ ...h, cluster: clusterAssignment.get(h.id) }));
    const connections = graph.links;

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

    const colors = ["red", "green", "white", "yellow", "blue", "grey", "black", "wheat"];

    const getColor = e => {
        console.log(e.id, e.cluster, colors[e.cluster]);
        return colors[e.cluster] || "#dd4854";
    };

    const node = svg
        .selectAll("circle")
        .data(holders)
        .enter()
        .append("circle")
        .attr("r", e => 20 * Math.sqrt(e.percentage))
        .attr("fill", getColor)
        .attr("stroke", getColor)
        .attr("data-cluster", e => e.cluster)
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
