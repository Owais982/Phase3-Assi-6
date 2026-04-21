import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import './Modal.css';

const Modal = ({ 
  isOpen, 
  onClose, 
  title, 
  description,
  children, 
  footer,
  maxWidth = '500px'
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-root">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-backdrop"
            onClick={onClose}
          />
          <div className="modal-wrapper">
            <motion.div 
              style={{ maxWidth }}
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="modal-surface"
            >
              <header className="modal-header">
                <div className="modal-title-group">
                  <h3 className="modal-title">{title}</h3>
                  {description && <p className="modal-subtitle">{description}</p>}
                </div>
                <button className="modal-close-btn" onClick={onClose}>
                  <X size={20} />
                </button>
              </header>
              <div className="modal-body">
                {children}
              </div>
              {footer && (
                <footer className="modal-footer">
                  {footer}
                </footer>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
