import { NavLink } from "react-router-dom";
import React from "react";

const Button = ({ text, onClick, to }) => {
    const classNames = "text-black rounded-lg text-center font-base font-bold font-title uppercase cursor-pointer py-3 px-6 bg-primary";

    return to ? (
        <NavLink className={classNames} to={to}>
            {text}
        </NavLink>
    ) : (
        <div
            onClick={() => {
                onClick();
            }}
            className={classNames}
        >
            {text}
        </div>
    );
};

Button.defaultProps = {
    onClick: () => {},
};

export default Button;
