import "./Token.scss";

import PropTypes from "prop-types";
import React from "react";
import close from "../assets/close.svg";

const Token = ({ token, onClick, onDelete }) => {

    const deleteToken = (e) => {
        e.preventDefault();
        e.stopPropagation();

        onDelete(token);
    }

    return (
        <div onClick={() => onClick(token)} className="token" key={token.token_address}>
            <div className="token__header">
                <h3>{token.name}</h3>
                {onDelete && <img className="token__close" src={close} alt="remove" onClick={deleteToken} />}
            </div>
            <p>{token.symbol}</p>
            <p>Decimals: {token.decimals}</p>
        </div>
    );
};

Token.propTypes = {
    token: PropTypes.object.isRequired,
    onClick: PropTypes.func.isRequired,
};

export default Token;
