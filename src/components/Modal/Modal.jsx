import React, { useEffect } from 'react';
import ReactDOM from 'react-dom';
import { CloseIcon } from '@ya.praktikum/react-developer-burger-ui-components';
import Styles from './Modal.module.css';
import ModalOverlay from '../ModalOverlay/ModalOverlay.jsx';

const modalRoot = document.getElementById('react-modals');

const Modal = ({ title, onClose, children }) => {
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };

        document.addEventListener('keydown', handleEscape);

        return () => {
            document.removeEventListener('keydown', handleEscape);
        };
    }, [onClose]);

    if (!modalRoot) {
        console.error('Modal root element not found!');
        return null;
    }

    return ReactDOM.createPortal(
        (
            <>
                <ModalOverlay onClose={onClose} />
                <div className={Styles.modal}>
                    <div className={Styles.header}>
                        <h2 className="text text_type_main-large">{title}</h2>
                        <button className={Styles.closeButton} onClick={onClose}>
                            <CloseIcon type="primary" />
                        </button>
                    </div>
                    <div className={Styles.content}>
                        {children}
                    </div>
                </div>
            </>
        ),
        modalRoot
    );
};

export default Modal;
