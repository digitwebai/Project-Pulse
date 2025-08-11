
import React, { Fragment } from 'react';
import { Icon } from './Icon';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity" aria-hidden="true" onClick={onClose}></div>

      {/* Modal Panel */}
      <div className="relative w-full max-w-2xl mx-4 transform rounded-xl bg-light-card dark:bg-dark-card text-left shadow-xl transition-all">
        <div className="p-6">
          <div className="flex items-start justify-between">
            <h3 className="text-lg font-semibold leading-6 text-light-text-primary dark:text-dark-text-primary" id="modal-title">
              {title}
            </h3>
            <button
              onClick={onClose}
              className="p-1 rounded-full text-light-text-secondary dark:text-dark-text-secondary hover:bg-light-border dark:hover:bg-dark-border transition-colors"
              aria-label="Close"
            >
              <Icon name="close" className="h-6 w-6" />
            </button>
          </div>
          <div className="mt-4">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;