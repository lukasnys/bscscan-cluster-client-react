import React from "react";
import Token from "./Token";

const Tokens = ({ nothingText, tokens, onClick, onDelete }) => {
    return (
        <>
            {!tokens.length ? (
                <p className="text-white">{nothingText}</p>
            ) : (
                <div className="scrollbar flex gap-8 flex-nowrap whitespace-nowrap overflow-auto">
                    {tokens.map(token => (
                        <Token key={token.token_address} token={token} onClick={() => onClick(token)} onDelete={onDelete} />
                    ))}
                </div>
            )}
        </>
    );
};

export default Tokens;
