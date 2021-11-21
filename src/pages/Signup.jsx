import React, { useContext, useState } from 'react'
import { NavLink, Navigate } from 'react-router-dom'
import { UserContext } from '../context/user.context'
import {signup} from '../services/auth.service'

const Signup = () => {
    const {currentUser, setCurrentUser, setAccessToken} = useContext(UserContext);

    // Fields
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // Errors
    const [usernameError, setUsernameError] = useState(false);
    const [emailError, setEmailError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);
    const [confirmPasswordError, setConfirmPasswordError] = useState(false);
    const [error, setError] = useState('');

    if (currentUser) {
        return <Navigate to='/app' />
    }

    const onSubmit = async (e) => {
        e.preventDefault();

        signup(username, email, password).then(({user, accesToken}) => {
            setCurrentUser(user);
            setAccessToken(accesToken);
        }).catch(err => {
            if(err.response.status === 409) {
                setError('This username or email is already associated with an account.')
                return;
            }

            setError('Something wen\'t wrong, please try again later');
        })
    }

    const changeUsername = _username => {
        if(!_username) setUsernameError(true);
        else setUsernameError(false);

        setUsername(_username);
    }

    const changeEmail = _email => {
        if(!_email) setEmailError(true);
        else setEmailError(false);

        setEmail(_email);
    }

    const changePassword = _password => {
        if(!_password) setPasswordError(true);
        else setPasswordError(false);

        setPassword(_password);
    }

    const changeConfirmPassword = _confirmPassword => {
        if(!_confirmPassword) setConfirmPasswordError(true);
        else setConfirmPasswordError(false);

        setConfirmPassword(_confirmPassword);
    }

    return (
        <div>
            <form onSubmit={onSubmit}>
                {error && error}

                <div>
                    <label htmlFor="txtUsername">Username</label>
                    <input value={username} onChange={(e) => changeUsername(e.currentTarget.value)} type="text" name="txtUsername" id="txtUsername" />
                </div>

                {usernameError && 'username is required'}

                <div>
                    <label htmlFor="txtEmail">Email address</label>
                    <input value={email} onChange={(e) => changeEmail(e.currentTarget.value)} type="text" name="txtEmail" id="txtEmail" />
                </div>

                {emailError && 'email is required'}

                <div>
                    <label htmlFor="txtPassword">Password</label>
                    <input value={password} onChange={(e) => changePassword(e.currentTarget.value)} type="password" name="txtPassword" id="txtPassword" />
                </div>

                {passwordError && 'password is required'}

                <div>
                    <label htmlFor="txtConfirmPassword">Confirm Password</label>
                    <input value={confirmPassword} onChange={(e) => changeConfirmPassword(e.currentTarget.value)} type="password" name="txtConfirmPassword" id="txtConfirmPassword" />
                </div>

                {confirmPasswordError && 'password confirmation is required'}
                {password === confirmPassword || 'Passwords don\'t match'}

                <input type="submit" value="Sign up" />
            </form>

            <p>Already have an account? <NavLink to="/login">Log in</NavLink> instead</p>
        </div>
    )
}

export default Signup
