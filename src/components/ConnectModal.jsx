import React from "react";
import ReactModal from "react-modal";
import { useMoralis } from "react-moralis";

import "./ConnectModal.scss";

const ConnectModal = ({ isOpen, onSuccess, setIsOpen }) => {
    const { authenticate } = useMoralis();

    return (
        <div>
            <ReactModal
                onRequestClose={() => setIsOpen(false)}
                overlayClassName="modal-overlay"
                className="modal-content connect-modal-content"
                isOpen={isOpen}
            >
                <h2 className="connect-modal-content__title">Connect your wallet</h2>
                <div
                    className="btn"
                    onClick={() =>
                        authenticate({
                            onSuccess: () => {
                                onSuccess();
                            },
                        })
                    }
                >
                    Metamask
                </div>
                <div
                    className="btn"
                    onClick={() =>
                        authenticate({
                            provider: "walletconnect",
                            chainId: 56,
                            onSuccess: () => {
                                onSuccess();
                            },
                        })
                    }
                >
                    WalletConnect
                </div>
                <span className="connect-modal-content__footer" onClick={() => setIsOpen(false)}> Close</span>
            </ReactModal>
        </div>
    );
};

export default ConnectModal;
