import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
    // Prevent scrolling when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    // Portal to body so the modal escapes parent stacking contexts
    // (main/footer both use z-10; navbar uses z-50)
    return createPortal(
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
                aria-hidden="true"
            />

            {/* Modal Container */}
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
                <div
                    className="w-full max-w-3xl max-h-[90vh] flex flex-col bg-surface rounded-xl shadow-2xl border border-border animate-fade-in-up"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="modal-title"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b border-border bg-surface/50 backdrop-blur">
                        <h3 id="modal-title" className="text-2xl font-bold text-text bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                            {title}
                        </h3>
                        <button
                            onClick={onClose}
                            className="p-2 text-text-secondary hover:text-primary transition-colors hover:bg-surface-opt rounded-lg"
                            aria-label="Close"
                        >
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Content - Scrollable */}
                    <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                        <div className="prose prose-invert max-w-none text-text">
                            {children}
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="p-4 border-t border-border bg-surface/50 flex justify-end">
                        <button
                            onClick={onClose}
                            className="px-6 py-2 bg-surface hover:bg-surface-opt text-text border border-border rounded-lg transition-colors"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </>,
        document.body
    );
};

export default Modal;
