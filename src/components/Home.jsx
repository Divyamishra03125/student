// src/components/Home.jsx
export default function Home({ onNavigate }) {
    return (
        <div className="home-container">
            <div className="hero-section">
                <h1>Kendriya Vidyalaya Kanpur Cantt</h1>
                <p className="subtitle">School Management System</p>
            </div>

            <div className="features-grid">
                <div className="feature-card animate-fade-in" onClick={() => onNavigate('student')} style={{ animationDelay: '0.1s' }}>
                    <div className="icon">👨‍🎓</div>
                    <h3>Student Portal</h3>
                    <p>Register, login, and access your dashboard to view academic results.</p>
                    <button className="btn btn-primary">Enter Portal</button>
                </div>

                <div className="feature-card animate-fade-in" onClick={() => onNavigate('teacher')} style={{ animationDelay: '0.2s' }}>
                    <div className="icon">👩‍🏫</div>
                    <h3>Teacher Portal</h3>
                    <p>Login to manage classes, upload marks, and track student performance.</p>
                    <button className="btn btn-primary">Teacher Login</button>
                </div>

                <div className="feature-card animate-fade-in" onClick={() => onNavigate('admin')} style={{ animationDelay: '0.3s' }}>
                    <div className="icon">🛡️</div>
                    <h3>Admin Login</h3>
                    <p>System management and administrative controls for the institution.</p>
                    <button className="btn btn-primary" style={{ backgroundColor: '#6366f1' }}>Manage System</button>
                </div>
            </div>
        </div>
    );
}
