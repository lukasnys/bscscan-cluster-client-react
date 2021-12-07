import React from 'react'
import ReactModal from 'react-modal'
import spinner from '../assets/spinner.svg'

const LoadingModal = ({isOpen, title, subtitle }) => {
    return (
        <div>
            <ReactModal style={{background: 'none'}} overlayClassName="modal-overlay" className="outline-none flex flex-col items-center bg-transparent" isOpen={isOpen}>
                <img className="w-20 h-20 mb-8" src={spinner} alt="loading-spinner" />
                <h4 className="text-white text-xl mb-1">{title}</h4>
                <p className="text-white text-opacity-75">{subtitle}</p>
            </ReactModal>
        </div>
    )
}

LoadingModal.defaultProps = {
    title: "Please wait while we're getting the data.",
    subtitle: "This might take a minute if you're the first one requesting this token.",
}

export default LoadingModal
