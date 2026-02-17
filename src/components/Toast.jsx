import { useState, useEffect } from 'react';
import './Toast.css';

/**
 * Toast notification component for user feedback
 * Auto-dismisses after specified duration
 */
export default function Toast({ message, type = 'info', duration = 3000, onClose }) {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false);
            if (onClose) onClose();
        }, duration);

        return () => clearTimeout(timer);
    }, [duration, onClose]);

    if (!isVisible) return null;

    return (
        <div className={`toast toast-${type}`} role="alert">
            <div className="toast-content">
                <span className="toast-icon">{getIcon(type)}</span>
                <span className="toast-message">{message}</span>
            </div>
            <button className="toast-close" onClick={() => {
                setIsVisible(false);
                if (onClose) onClose();
            }} aria-label="Close notification">
                ✕
            </button>
        </div>
    );
}

function getIcon(type) {
    switch (type) {
        case 'success': return '✓';
        case 'error': return '✕';
        case 'warning': return '⚠';
        case 'info':
        default: return 'ℹ';
    }
}
