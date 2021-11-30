import React, { useContext, useState } from "react";
import { NavLink, Navigate } from "react-router-dom";

import { login } from "../services/auth.service";
import { UserContext } from "../context/user.context";

import "./Form.scss";
import graph from "../assets/graph-full-screen.svg";
import back from "../assets/back-icon.svg";
import eye from "../assets/eye.svg";
import eyeCross from "../assets/eye-cross.svg";

const Login = () => {
    const { currentUser, setCurrentUser, setAccessToken } = useContext(UserContext);

    // Fields
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);

    // Errors
    const [usernameError, setUsernameError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);
    const [error, setError] = useState(false);

    if (currentUser) {
        return <Navigate to="/app" />;
    }

    const onSubmit = async e => {
        e.preventDefault();

        setError(false);

        // Set errors
        if (!username || !password) {
            if (!username) setUsernameError(true);
            if (!password) setPasswordError(true);
            return;
        }

        // Send login request
        login(username, password)
            .then(({ user, accessToken }) => {
                setCurrentUser(user);
                setAccessToken(accessToken);
            })
            .catch(err => {
                setError(true);
            });
    };

    const changeUsername = _username => {
        if (!_username) setUsernameError(true);
        else setUsernameError(false);

        setUsername(_username);
    };

    const changePassword = _password => {
        if (!_password) setPasswordError(true);
        else setPasswordError(false);

        setPassword(_password);
    };

    return (
        <div className="form-page gradient-background">
            <div className="content-container">
                <form onSubmit={onSubmit}>
                    <div className="form-header">
                        <NavLink to="/">
                            <img src={back} alt="back" />
                        </NavLink>
                        <h1>Log in</h1>
                        <div></div>
                    </div>

                    {error && <span className="main-error error-text">Incorrect username or password</span>}

                    <div className="form-element">
                        <label className="form-label" htmlFor="txtUsername">
                            Username
                        </label>
                        <input
                            className={`form-control ${usernameError && "error"}`}
                            onChange={e => changeUsername(e.currentTarget.value)}
                            value={username}
                            type="text"
                            name="txtUsername"
                            id="txtUsername"
                        />
                        <span className="error-text">{usernameError && "Username is required!"}</span>
                    </div>

                    <div className="form-element">
                        <label className="form-label" htmlFor="txtPassword">
                            Password
                        </label>
                        <div className="form-icon-container">
                            <input
                                className={`form-control ${passwordError && "error"}`}
                                onChange={e => changePassword(e.currentTarget.value)}
                                value={password}
                                type={showPassword ? "text" : "password"}
                                name="txtPassword"
                                id="txtPassword"
                            />
                            <img
                                onClick={() => {
                                    setShowPassword(!showPassword);
                                }}
                                src={showPassword ? eyeCross : eye}
                                alt="show password"
                            />
                        </div>
                        <span className="error-text">{passwordError && "Password is required!"}</span>
                    </div>                    
                    <input className="btn" type="submit" value="Log in" />
                </form>

                <p>
                    Don't have an account? <NavLink to="/signup">Sign up</NavLink> instead
                </p>

                <p>
                    <NavLink to="/reset-password">Forgot password?</NavLink>
                </p>
            </div>

            <img className="graph" src={graph} alt="graph" />
        </div>
    );
};

export default Login;
