import React from "react";
import ReactModal from "react-modal";
import { shortenText } from "../helpers/text";

const Subtitle = ({ text }) => {
    return <h4 className="text-primary mt-8 mb-1 font-bold text-lg">{text}</h4>;
};

const TokenDetailsModal = ({ onRequestClose, isOpen, graph, token }) => {
    const getDateString = _date => {
        const date = new Date(_date);
        return date.getFullYear() + "-" + (date.getMonth() + (1 % 12)) + "-" + date.getDate();
    };

    return (
        <ReactModal
            onRequestClose={onRequestClose}
            overlayClassName="modal-overlay"
            className="modal-content scrollbar text-center max-h-3/4 overflow-y-scroll"
            isOpen={isOpen}
        >
            <h1 className="text-primary text-3xl font-bold">{token.name}</h1>
            <h2 className="text-white text-2xl text-opacity-90 font-bold">{token.symbol}</h2>
            <h3 className="text-white text-lg text-opacity-75">Decimals: {token.decimals}</h3>
            <Subtitle text="Last updated" />
            <h2 className="text-white text-opacity-90 text-2xl font-bold">{getDateString(token.date_added)}</h2>

            {!!graph && !!graph.links && (
                <>
                    <Subtitle text="Number of links" />
                    <h2 className="text-white text-opacity-90 text-4xl font-bold">{graph.links.length}</h2>
                </>
            )}

            {!!graph && !!graph.holders && (
                <>
                    <Subtitle text="Hidden wallets" />
                    {graph.holders
                        .filter(h => h.name || h.is_contract)
                        .map(holder => (
                            <a
                                className="block text-white text-opacity-60 hover:underline"
                                href={`https://bscscan.com/token/0xaf96a19c2dd4a0f6b077d9481fcc8c9102faa141?a=${holder.holder_address}`}
                                key={holder.holder_address}
                            >
                                {holder.name || shortenText(holder.holder_address, 24)}
                            </a>
                        ))}
                </>
            )}
        </ReactModal>
    );
};

export default TokenDetailsModal;
