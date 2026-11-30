import React from "react";

const DemoBanner = () => (
    <div
        style={{ zIndex: 9999 }}
        className="fixed bottom-4 right-4 max-w-9/10 px-4 py-2 rounded-xl bg-dark bg-opacity-90 text-white text-sm shadow-lg border border-white border-opacity-10"
    >
        <span className="font-bold text-primary uppercase font-title mr-2">Demo</span>
        Mock data: no real wallets, tokens or payments.{" "}
        <a
            className="underline text-white text-opacity-75 hover:text-opacity-100"
            href="https://github.com/lukasnys/bscscan-cluster-client-react"
            target="_blank"
            rel="noopener noreferrer"
        >
            Source
        </a>
    </div>
);

export default DemoBanner;
