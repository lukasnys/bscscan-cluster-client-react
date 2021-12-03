import React from 'react'
import ReactModal from 'react-modal'

import spinner from '../assets/spinner.svg'
import './LoadingModal.scss'

const LoadingModal = ({isOpen, title, subtitle }) => {
    return (
        <div>
            <ReactModal overlayClassName="modal-overlay" className="modal-content loading-modal-content" isOpen={isOpen}>
                <img className="loading-modal-content__spinner" src={spinner} alt="loading-spinner" />
                <h4>{title}</h4>
                <p>{subtitle}</p>
            </ReactModal>
        </div>
    )
}

LoadingModal.defaultProps = {
    title: "Please wait while we're getting the data.",
    subtitle: "This might take a minute if you're the first one requesting this token.",
}

export default LoadingModal
