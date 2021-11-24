import React from 'react'
import { NavLink } from 'react-router-dom'
import './Home.scss'
import graph from '../assets/graph.svg';

const Home = () => {
    return (
        <div className="home-page gradient-background">
            <div className="content-container">
                <h1>BSC CLUSTER TOOL</h1>
                <h2>Get insights in BSC BASED CRYPTOCURRENCIES</h2>

                <h3>The BSC Cluster tool enables you to see the top 150 holders of a specific BSC cryptocurrency. It also shows connections between these holders based on historical BNB transactions.</h3>

                <div className="cta-container">
                    <NavLink className="cta" to="/signup">Sign up now</NavLink>
                    <span className="loginSpan">Already have an account? <NavLink to="/login">Log in</NavLink> instead!</span>
                </div>
            </div>

            <img className="graph" src={graph} alt="graph" />
        </div>
    )
}

export default Home
