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
        <div onClick={() => onClick(token)} key={token.token_address} className="text-white cursor-pointer bg-dark hover:bg-darkHover px-8 py-6 rounded-2xl">
            <div className="mb-1 flex justify-between items-center gap-6">
                <h2 className="text-lg font-bold">{token.name}</h2>
                {onDelete && <img className="w-8 h-8 p-2" src={close} alt="remove" onClick={deleteToken} />}
            </div>
            <p className="opacity-75">{token.symbol}</p>
            <p className="opacity-75">Decimals: {token.decimals}</p>
        </div>
    );
};

Token.propTypes = {
    token: PropTypes.object.isRequired,
    onClick: PropTypes.func.isRequired,
};

export default Token;
