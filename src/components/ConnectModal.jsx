import Button from './Button'
import React from "react";
import ReactModal from "react-modal";
import { useMoralis } from "react-moralis";

const ConnectModal = ({ isOpen, onSuccess, setIsOpen }) => {
    const { authenticate } = useMoralis();

    return (
        <div>
            <ReactModal
                onRequestClose={() => setIsOpen(false)}
                overlayClassName="modal-overlay"
                className="modal-content flex flex-col gap-2"
                isOpen={isOpen}
            >
                <h2 className="text-xl font-title font-bold uppercase mb-4">Connect your wallet</h2>
                <Button text="Metamask" onClick={() =>
                        authenticate({
                            onSuccess: () => {
                                onSuccess();
                            },
                        })
                    } />
                <Button
                text="WalletConnect"
                    onClick={() =>
                        authenticate({
                            provider: "walletconnect",
                            chainId: 56,
                            onSuccess: () => {
                                onSuccess();
                            },
                        })
                    }
                />
            </ReactModal>
        </div>
    );
};

export default ConnectModal;
