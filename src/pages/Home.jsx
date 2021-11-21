import React from 'react'
import { NavLink } from 'react-router-dom'

const Home = () => {
    return (
        <div>
            <h1>BscScan Cluster Chart</h1>
            <h2>Get proper insight in BSC tokens!</h2>

            <NavLink to="/signup"></NavLink>
        </div>
    )
}

export default Home
