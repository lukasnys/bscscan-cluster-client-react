import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { MoralisProvider } from "react-moralis";
import ReactModal from "react-modal";

import Home from "./pages/Home";
import Main from "./pages/Main";
import Dashboard from "./pages/Dashboard";
import Pricing from "./pages/Pricing";
import PrivateRoute from "./pages/PrivateRoute";

function App() {
    ReactModal.setAppElement("#root");

    return (
        <MoralisProvider
            serverUrl="https://oxzsukifdzgt.usemoralis.com:2053/server"
            appId="N65bnVruAuNwEep1FHw0NNinCEoH0J8u1WwFNY1v"
        >
            <Router>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/pricing" element={<PrivateRoute subscriptionRequired={false} />}>
                        <Route path="/pricing" element={<Pricing />} />
                    </Route>
                    <Route path="/app" element={<PrivateRoute />}>
                        <Route path="/app" element={<Dashboard />} />
                        <Route path="/app/:contract" element={<Main />} />
                    </Route>
                </Routes>
            </Router>
        </MoralisProvider>
    );
}

export default App;
