import { useState } from 'react';
import './ConfirmDialog.css';

/**
 * Modern, accessible confirmation dialog component
 * Replaces the deprecated window.confirm()
 */
export default function ConfirmDialog({ isOpen, title, message, onConfirm, onCancel, confirmText = 'Confirm', cancelText = 'Cancel', variant = 'default' }) {
    if (!isOpen) return null;

    const handleConfirm = () => {
        onConfirm();
    };

    const handleCancel = () => {
        onCancel();
    };

    return (
        <div className="confirm-dialog-overlay" onClick={handleCancel}>
            <div className="confirm-dialog" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="dialog-title">
                <div className="confirm-dialog-header">
                    <h3 id="dialog-title">{title}</h3>
                </div>
                <div className="confirm-dialog-body">
                    <p>{message}</p>
                </div>
                <div className="confirm-dialog-footer">
                    <button className="btn btn-secondary" onClick={handleCancel} autoFocus>
                        {cancelText}
                    </button>
                    <button className={`btn btn-${variant}`} onClick={handleConfirm}>
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
}
