import React from "react";
import ReactModal from "react-modal";
import { shortenText } from "../helpers/text";

const Transactions = ({ onRequestClose, isOpen, wallet, graph }) => {
    const getBnbValueText = (bnb) => {
        const text = parseFloat(bnb).toFixed(2);
        return text < 0.01 ? "<0.01" : text;
    }

    return (
        <ReactModal onRequestClose={onRequestClose} overlayClassName="modal-overlay" className="modal-content" isOpen={isOpen}>
            <h1 className="text-white text-3xl font-bold">BNB Transactions</h1>

            <h2 className="text-white text-xl mb-8">
                #{wallet.id} {shortenText(wallet.holder_address)}
            </h2>

            <div className="mb-8">
                {graph.links
                    .filter(l => l.source.id === wallet.id || l.target.id === wallet.id)
                    .map(link =>
                        link.source.id === wallet.id ? (
                            <p key={link.source.id + "-" + link.target.id}>
                                <span className="text-white text-opacity-75">
                                    #{link.target.id} {shortenText(link.target.holder_address)}{" "}
                                </span>
                                {link.outgoing > 0 && (
                                    <a
                                        className="bg-red-500 mx-1 px-2"
                                        target="_blank"
                                        rel="noreferrer"
                                        href={`https://bscscan.com/address/${link.target.holder_address}?fromaddress=${wallet.holder_address}`}
                                    >
                                        {getBnbValueText(link.outgoing)}
                                    </a>
                                )}
                                {link.incoming > 0 && (
                                    <a
                                        className="bg-green-700 mx-1 px-2"
                                        target="_blank"
                                        rel="noreferrer"
                                        href={`https://bscscan.com/address/${wallet.holder_address}?fromaddress=${link.target.holder_address}`}
                                    >
                                        {getBnbValueText(link.incoming)}
                                    </a>
                                )}
                            </p>
                        ) : (
                            <p key={link.target.id + "-" + link.source.id}>
                                <span className="text-white text-opacity-75">
                                    #{link.source.id} {shortenText(link.source.holder_address)}{" "}
                                </span>
                                {link.outgoing > 0 && (
                                    <a
                                        className="bg-red-500 mx-1 px-2"
                                        target="_blank"
                                        rel="noreferrer"
                                        href={`https://bscscan.com/address/${wallet.holder_address}?fromaddress=${link.source.holder_address}`}
                                    >
                                        {getBnbValueText(link.outgoing)}
                                    </a>
                                )}
                                {link.incoming > 0 && (
                                    <a
                                        className="bg-green-700 mx-1 px-2"
                                        target="_blank"
                                        rel="noreferrer"
                                        href={`https://bscscan.com/address/${link.source.holder_address}?fromaddress=${wallet.holder_address}`}
                                    >
                                        {getBnbValueText(link.incoming)}
                                    </a>
                                )}
                            </p>
                        )
                    )}
            </div>
            <p>
                <span className="bg-red-500 mx-1 px-2">BNB</span> sent from #{wallet.id}
            </p>
            <p>
                <span className="bg-green-700 mx-1 px-2">BNB</span> received by #{wallet.id}
            </p>
        </ReactModal>
    );
};

export default Transactions;
