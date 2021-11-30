import React, { useContext, useState } from "react";
import { NavLink, Navigate } from "react-router-dom";
import { UserContext } from "../context/user.context";
import { signup } from "../services/auth.service";

import "./Form.scss";
import graph from "../assets/graph-full-screen.svg";
import back from "../assets/back-icon.svg";
import eye from "../assets/eye.svg";
import eyeCross from "../assets/eye-cross.svg";

import PasswordStrength from "../components/PasswordStrength";

const Signup = () => {
    const { currentUser, setCurrentUser, setAccessToken } = useContext(UserContext);

    // Fields
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [passwordFocus, setPasswordFocus] = useState(false);
    const [passwordValidity, setPasswordValidity] = useState(false);
    
    // Errors
    const [error, setError] = useState("");
    const [usernameError, setUsernameError] = useState(false);
    const [emailError, setEmailError] = useState(false);
    const [passwordError, setPasswordError] = useState("");

    if (currentUser) {
        return <Navigate to="/app" />;
    }

    const onSubmit = async e => {
        e.preventDefault();

        if (!passwordValidity || !username || !email || !password) {
            if (!passwordValidity) setPasswordError("Please check all password requirements.");
            if (!username) setUsernameError("Username is required");
            if (!email) setEmailError("Email is required");
            if (!password) setPasswordError("Password is required");
            return;
        }

        signup(username, email, password)
            .then(({ user, accesToken }) => {
                setCurrentUser(user);
                setAccessToken(accesToken);
            })
            .catch(err => {
                if (!err || !err.response) {
                    setError("Something wen't wrong, please try again later.");
                    return;
                }

                if (err.response.status === 409) {
                    setError("This username or email is already associated with an account.");
                    setUsernameError("Username has to be unique");
                    setEmailError("Email has to be unique");
                    return;
                }
            });
    };

    const changeUsername = _username => {
        if(!_username) setUsernameError("Email is required");
        else setUsernameError(false);
        setUsername(_username);
    };

    const changeEmail = _email => {
        if(!_email) setEmailError("Email is required");
        else setEmailError(false);
        setEmail(_email);
    };

    const changePassword = _password => {
        if(!_password) setPasswordError("Password is required");
        else setPasswordError(false);
        setPassword(_password);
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

                {error && <span className="main-error error-text">{error}</span>}

                <form onSubmit={onSubmit}>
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
                        <span className="error-text">{usernameError && usernameError}</span>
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
                        <span className="error-text">{emailError && emailError}</span>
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
                                onFocus={() => setPasswordFocus(true)}
                                onBlur={() => setPasswordFocus(false)}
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
                        <span className="error-text">{passwordError && passwordError}</span>
                        {passwordFocus && <PasswordStrength setValid={valid => setPasswordValidity(valid)} password={password} />}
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
