import React, { useContext, useEffect, useState } from "react";
import { Navigate, useParams } from "react-router";

import { UserContext } from "../context/user.context";
import drawGraph from "../helpers/graph";
import { getGraph } from "../services/graph.service";

import "./Main.scss";

const Main = () => {
    const { accessToken } = useContext(UserContext);
    const {contract} = useParams();

    const selectCluster = (event, i, nodes) => {
        console.log(event, i, nodes);
    }

    useEffect(() => {
        if(!accessToken) return;

        getGraph(contract, accessToken).then(graph => {
            drawGraph(graph, selectCluster);
        }).catch(err => {
            console.error('something went wrong')
        })
    }, [accessToken]);

    return (
        <div className="main-page gradient-background">
            <div id="dataViz"></div>
        </div>
    );
};

export default Main;
