import { Provider as AlertProvider, positions, transitions } from "react-alert";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Main from "./pages/Main";
import { MoralisProvider } from "react-moralis";
import Pricing from "./pages/Pricing";
import PrivateRoute from "./pages/PrivateRoute";
import React from "react";
import ReactModal from "react-modal";

function App() {
    ReactModal.setAppElement("#root");

    const options = {
        position: positions.BOTTOM_CENTER,
        timeout: 5000,
        transition: transitions.FADE,
    };

    const AlertTemplate = ({ options, message }) => <div className={`alert alert--${options.type}`}>{message}</div>;

    return (
        <MoralisProvider
            serverUrl="https://oxzsukifdzgt.usemoralis.com:2053/server"
            appId="N65bnVruAuNwEep1FHw0NNinCEoH0J8u1WwFNY1v"
        >
            <AlertProvider template={AlertTemplate} {...options}>
                <Router>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/pricing" element={<PrivateRoute subscriptionRequired={false} />}>
                            <Route path="/pricing" element={<Pricing />} />
                        </Route>
                        <Route path="/app" element={<PrivateRoute subscriptionRequired={true} />}>
                            <Route path="/app" element={<Dashboard />} />
                            <Route path="/app/:contract" element={<Main />} />
                        </Route>
                    </Routes>
                </Router>
            </AlertProvider>
        </MoralisProvider>
    );
}

export default App;
