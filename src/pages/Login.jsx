import React, { useContext, useState } from 'react'
import { NavLink, Navigate } from 'react-router-dom'

import { login } from '../services/auth.service';
import {UserContext} from '../context/user.context';

const Login = () => {
    const { currentUser, setCurrentUser, setAccessToken } = useContext(UserContext);

    // Fields
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    
    // Errors
    const [usernameError, setUsernameError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);
    const [error, setError] = useState(false);

    if (currentUser) {
        return <Navigate to="/app" />
    }

    const onSubmit = async (e) => {
        e.preventDefault();

        setError(false);

        // Set errors
        if(!username || !password) {
            if(!username) setUsernameError(true);
            if(!password) setPasswordError(true);
            return;
        }

        // Send login request
        login(username, password)
        .then(({user, accessToken}) => {
            setCurrentUser(user);
            setAccessToken(accessToken);
        })
        .catch(err => {
            setError(true);
        })
    }

    const changeUsername = _username => {
        if (!_username) setUsernameError(true);
        else setUsernameError(false);

        setUsername(_username);
    }

    const changePassword = _password => {
        if(!_password) setPasswordError(true);
        else setPasswordError(false);

        setPassword(_password);
    }

    return (
        <div>
           <form onSubmit={onSubmit}>
                <div>
                    <label htmlFor="txtUsername">Username</label>
                    <input onChange={(e) => changeUsername(e.currentTarget.value)} value={username} type="text" name="txtUsername" id="txtUsername" />
                </div>

                {usernameError && 'Username is required!'}

                <div>
                    <label htmlFor="txtPassword">Password</label>
                    <input onChange={(e) => changePassword(e.currentTarget.value)} value={password} type="password" name="txtPassword" id="txtPassword" />
                </div>

                {passwordError && 'Password is required!'}

                {error && 'Incorrect username or password'}

                <input type="submit" value="Log in" />
            </form>

            <p>Don't have an account? <NavLink to="/signup">Sign up</NavLink> instead</p>

        </div>
    )
}

export default Login
