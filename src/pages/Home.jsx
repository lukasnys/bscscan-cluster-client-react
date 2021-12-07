import React, { useState } from "react";

import Button from "../components/Button";
import ConnectModal from "../components/ConnectModal";
import Pricing from "./Pricing";
import graph from "../assets/graph.svg";
import { useMoralis } from "react-moralis";

const Home = () => {
    const { logout, isAuthenticated } = useMoralis();

    const [openConnect, setOpenConnect] = useState(false);

    return (
        <>
            <ConnectModal
                isOpen={openConnect}
                setIsOpen={open => setOpenConnect(open)}
                onSuccess={() => {
                    setOpenConnect(false);
                }}
            />

            <div className="home-page overflow-hidden py-16 px-8 relative min-h-full h-full gradient-background sm:px-16 lg:flex lg:flex-col lg:justify-center xl:px-40">
                <div className="animate-fromTop lg:animate-fromLeft lg:max-w-8/10 xl:max-w-7/10">
                    <h1 className="font-title mb-2 uppercase text-center text-white text-3xl sm:text-5xl lg:text-left md:text-6xl lg:text-7xl">
                        BSC CLUSTER TOOL
                    </h1>
                    <h2 className="font-title mb-8 uppercase text-center text-white text-xl sm:text-2xl lg:text-left md:text-3xl">
                        Get insights in BSC BASED CRYPTOCURRENCIES
                    </h2>

                    <h3 className="text-center mb-8 text-white text-base sm:text-lg lg:text-left md:text-xl">
                        The BSC Cluster tool enables you to see the top 150 holders of a specific BSC cryptocurrency. It also shows connections
                        between these holders based on historical BNB transactions.
                    </h3>

                    <div className="flex flex-col gap-2 items-center lg:flex-row lg:gap-8">
                        {(!isAuthenticated && <Button onClick={() => setOpenConnect(true)} text="Connect your wallet!" />) || (
                            <>
                                <Button className="mb-2" to="/app" text="Go to app" />
                                <span className="text-white text-base loginSpan">
                                    Not your wallet?{" "}
                                    <span
                                        className="cursor-pointer font-bold"
                                        onClick={() => {
                                            logout();
                                        }}
                                    >
                                        Logout
                                    </span>{" "}
                                    here.
                                </span>
                            </>
                        )}
                    </div>
                </div>

                <img
                    className="graph w-10/12 h-100 bottom-0 mt-20 mx-auto animate-fromBottom md:w-8/12 lg:top-0 lg:bottom-0 lg:animate-fromRight lg:absolute lg:w-auto lg:my-auto lg:max-h-3/4 lg:right-16 xl:right-40"
                    src={graph}
                    alt="graph"
                />
            </div>

            <Pricing />
        </>
    );
};

export default Home;
