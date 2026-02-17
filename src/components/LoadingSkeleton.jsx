import './LoadingSkeleton.css';

/**
 * Loading skeleton component for better perceived performance
 */
export default function LoadingSkeleton({ type = 'default' }) {
    if (type === 'card') {
        return (
            <div className="skeleton-card">
                <div className="skeleton skeleton-avatar"></div>
                <div className="skeleton skeleton-text"></div>
                <div className="skeleton skeleton-text short"></div>
            </div>
        );
    }

    if (type === 'table') {
        return (
            <div className="skeleton-table">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="skeleton-row">
                        <div className="skeleton skeleton-text"></div>
                        <div className="skeleton skeleton-text"></div>
                        <div className="skeleton skeleton-text"></div>
                    </div>
                ))}
            </div>
        );
    }

    return <div className="skeleton skeleton-text"></div>;
}
