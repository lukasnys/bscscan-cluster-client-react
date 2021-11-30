import React, { useEffect, useState } from 'react'

import './PasswordStrength.scss'

const PasswordStrength = ({password, setValid}) => {
    const [validity, setValidity] = useState({length: false, upperCase: false, lowerCase: false, number: false})

    useEffect(() => {
        setValidity({
            length: password.length >= 8,
            upperCase: password.toLowerCase() !== password,
            lowerCase: password.toUpperCase() !== password,
            number: /\d/.test(password)
        });

        setValid(validity.length && validity.upperCase && validity.lowerCase && validity.number);

    }, [password])

    return (
        <ul className="password-requirements">
            <li className={validity.length ? "requirement-done" : ""}>8 characters minimum</li>
            <li className={validity.upperCase ? "requirement-done" : ""}>One uppercase character</li>
            <li className={validity.lowerCase ? "requirement-done" : ""}>One lowercase character</li>
            <li className={validity.number ? "requirement-done" : ""}>One number</li>
        </ul>
    )
}

export default PasswordStrength;
