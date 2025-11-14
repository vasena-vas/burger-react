import React from 'react';
import Styles from './ModalOverlay.module.css';

const ModalOverlay = ({ onClose }) => {
    return (
        <div className={Styles.overlay} onClick={onClose}></div>
    );
};

export default ModalOverlay;
