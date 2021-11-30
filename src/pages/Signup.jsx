import React, { useContext, useState } from "react";
import { NavLink, Navigate } from "react-router-dom";
import { UserContext } from "../context/user.context";
import { signup } from "../services/auth.service";

import "./Form.scss";
import graph from "../assets/graph-full-screen.svg";
import back from "../assets/back-icon.svg";
import eye from "../assets/eye.svg";

const Signup = () => {
    const { currentUser, setCurrentUser, setAccessToken } = useContext(UserContext);

    // Fields
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Errors
    const [usernameError, setUsernameError] = useState(false);
    const [emailError, setEmailError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);
    const [confirmPasswordError, setConfirmPasswordError] = useState(false);
    const [error, setError] = useState("");

    if (currentUser) {
        return <Navigate to="/app" />;
    }

    const onSubmit = async e => {
        e.preventDefault();

        signup(username, email, password)
            .then(({ user, accesToken }) => {
                setCurrentUser(user);
                setAccessToken(accesToken);
            })
            .catch(err => {
                if (!err || !err.response) {
                    setError("Something wen't wrong, please try again later");
                    return;
                }

                if (err.response.status === 409) {
                    setError("This username or email is already associated with an account.");
                    return;
                }
            });
    };

    const changeUsername = _username => {
        if (!_username) setUsernameError(true);
        else setUsernameError(false);

        setUsername(_username);
    };

    const changeEmail = _email => {
        if (!_email) setEmailError(true);
        else setEmailError(false);

        setEmail(_email);
    };

    const changePassword = _password => {
        if (!_password) setPasswordError(true);
        else setPasswordError(false);

        setPassword(_password);
    };

    const changeConfirmPassword = _confirmPassword => {
        if (!_confirmPassword) setConfirmPasswordError(true);
        else setConfirmPasswordError(false);

        setConfirmPassword(_confirmPassword);
    };

    return (
        <div className="form-page gradient-background">
            <div className="content-container">
                <div className="form-header">
                    <NavLink to="/">
                        <img src={back} alt="back" />
                    </NavLink>
                    <h1>Sign up</h1>
                    <div></div>
                </div>

                <form onSubmit={onSubmit}>
                    {error && error}

                    <div className="form-element">
                        <label className="form-label" htmlFor="txtUsername">
                            Username
                        </label>
                        <input
                            className={`form-control ${usernameError && "error"}`}
                            value={username}
                            onChange={e => changeUsername(e.currentTarget.value)}
                            type="text"
                            name="txtUsername"
                            id="txtUsername"
                        />
                        <span className="error-text">{usernameError && "Username is required"}</span>
                    </div>

                    <div className="form-element">
                        <label className="form-label" htmlFor="txtEmail">
                            Email address
                        </label>
                        <input
                            className={`form-control ${emailError && "error"}`}
                            value={email}
                            onChange={e => changeEmail(e.currentTarget.value)}
                            type="text"
                            name="txtEmail"
                            id="txtEmail"
                        />
                        <span className="error-text">{emailError && "Email is required"}</span>
                    </div>

                    <div className="form-element">
                        <label className="form-label" htmlFor="txtPassword">
                            Password
                        </label>
                        <div className="form-icon-container">
                            <input
                                className={`form-control ${passwordError && "error"}`}
                                value={password}
                                onChange={e => changePassword(e.currentTarget.value)}
                                type={showPassword ? "text" : "password"}
                                name="txtPassword"
                                id="txtPassword"
                            />
                            <img
                                onClick={() => {
                                    setShowPassword(!showPassword);
                                }}
                                src={eye}
                                alt="show password"
                            />
                        </div>
                        <span className="error-text">{passwordError && "Password is required"}</span>
                    </div>

                    <div className="form-element">
                        <label className="form-label" htmlFor="txtConfirmPassword">
                            Confirm Password
                        </label>
                        <div className="form-icon-container">
                            <input
                                className={`form-control ${confirmPasswordError && "error"}`}
                                value={confirmPassword}
                                onChange={e => changeConfirmPassword(e.currentTarget.value)}
                                type={showConfirmPassword ? "text" : "password"}
                                name="txtConfirmPassword"
                                id="txtConfirmPassword"
                            />
                            <img
                                onClick={() => {
                                    setShowConfirmPassword(!showConfirmPassword);
                                }}
                                src={eye}
                                alt="show confirm password"
                            />
                        </div>
                        <span className="error-text">
                            {(confirmPasswordError && "Password confirmation is required") || (password !== confirmPassword && "Passwords don't match")}
                        </span>
                    </div>

                    <input className="btn" type="submit" value="Sign up" />
                </form>

                <p>
                    Already have an account? <NavLink to="/login">Log in</NavLink> instead
                </p>
            </div>

            <img className="graph" src={graph} alt="graph" />
        </div>
    );
};

export default Signup;
