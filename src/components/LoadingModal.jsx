import React from 'react'
import ReactModal from 'react-modal'

import spinner from '../assets/spinner.svg'
import './LoadingModal.scss'

const LoadingModal = ({isOpen}) => {
    return (
        <div>
            <ReactModal overlayClassName="modal-overlay" className="modal-content loading-modal-content" isOpen={isOpen}>
                <img className="loading-modal-content__spinner" src={spinner} alt="loading-spinner" />
                <h4>Please wait while we're getting the data.</h4>
                <p>This might take a minute if you're the first one requesting this token.</p>
            </ReactModal>
        </div>
    )
}

export default LoadingModal
