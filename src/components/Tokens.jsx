import './Tokens.scss';

import React from "react";
import Token from "./Token";

const Tokens = ({ nothingText, tokens, onClick, onDelete }) => {
    return (
        <>
            {!tokens.length ? (
                <p className="nothing-text">{nothingText}</p>
            ) : (
                <div className="tokens-container">
                    {tokens.map(token => (
                        <Token key={token.token_address} token={token} onClick={() => onClick(token)} onDelete={onDelete} />
                    ))}
                </div>
            )}
        </>
    );
};

export default Tokens;
