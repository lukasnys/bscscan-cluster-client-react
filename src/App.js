import React, { useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { hotjar } from "react-hotjar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Main from "./pages/Main";

import UserProvider from "./context/user.context";
import PrivateRoute from "./pages/PrivateRoute";
import Dashboard from "./pages/Dashboard";

function App() {
    useEffect(() => {
        hotjar.initialize("2724606", 6);
    }, []);

    return (
        <UserProvider>
            <Router>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/app" element={<PrivateRoute />}>
                        <Route path="/app" element={<Dashboard />} />
                        <Route path="/app/:contract" element={<Main />} />
                    </Route>
                </Routes>
            </Router>
        </UserProvider>
    );
}

export default App;
