import React, { useState } from "react";
import { NavLink } from "react-router-dom";

import { resetPassword } from "../services/auth.service";

import back from "../assets/back-icon.svg";
import graph from "../assets/graph-full-screen.svg";

const ResetPassword = () => {
    const [email, setEmail] = useState("");

    const [error, setError] = useState(false);
    const [emailError, setEmailError] = useState(false);

    const [mailSent, setMailSent] = useState(false);

    const onSubmit = e => {
        e.preventDefault();

        setError("");

        if (!email) {
            setEmailError(true);
            return;
        }

        setMailSent(true);


        resetPassword(email)
            .then(() => {
                setMailSent(true);
            })
            .catch(err => {
                setError("Something wen't wrong, please try again.");
            });
    };

    const changeEmail = _email => {
        setEmailError(!_email);
        setEmail(_email);
    };

    return (
        <div className="form-page gradient-background">
            <div className="content-container">
                <div className="form-header">
                    <NavLink to="/">
                        <img src={back} alt="back" />
                    </NavLink>
                    <h1>Reset password</h1>
                    <div></div>
                </div>

                {mailSent && <p>An email has been sent. Please click the link when you get it.</p>}

                {mailSent || (
                    <>
                        <h4 className="text-center">Don't worry, happens to the best of us.</h4>

                        {error && <span className="main-error error-text">{error}</span>}

                        <form onSubmit={onSubmit}>
                            <div className="form-element">
                                <label htmlFor="txtEmail" className="form-label">
                                    Email address or username
                                </label>
                                <input
                                    className={`form-control ${emailError && "error"}`}
                                    value={email}
                                    onChange={e => changeEmail(e.currentTarget.value)}
                                    type="text"
                                    name="txtEmail"
                                    id="txtEmail"
                                />
                                <span className="error-text">{emailError && "This field is required"}</span>
                            </div>

                            <input className="btn" type="submit" value="Email me a recovery link" />
                        </form>
                    </>
                )}
            </div>

            <img className="graph" src={graph} alt="graph" />
        </div>
    );
};

export default ResetPassword;
