import { useState } from 'react';
import StudentRegistry from './StudentRegistry';
import Results from './Results';
import { authService, studentService } from '../services/api';

export default function StudentPortal() {
    const [mode, setMode] = useState('login'); // 'login', 'register', 'dashboard'
    const [loginData, setLoginData] = useState({ name: '', rollNo: '' });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [authenticatedUser, setAuthenticatedUser] = useState(null);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        try {
            // LOGIN BY NAME AND CLASS
            console.log("Portal: Login attempt for", loginData.name, "in Class", loginData.rollNo);
            const searchResults = await studentService.searchStudents(loginData.name.trim());

            const student = Array.isArray(searchResults)
                ? searchResults.find(s => {
                    const dbName = (s.name || "").trim().toLowerCase();
                    const inputName = (loginData.name || "").trim().toLowerCase();
                    const dbClass = String(s.studentClass || "").toLowerCase().replace('class', '').trim();
                    const inputClass = String(loginData.rollNo).toLowerCase().replace('class', '').trim();
                    return dbName === inputName && dbClass === inputClass;
                })
                : null;

            if (student && student.id) {
                setAuthenticatedUser(student);
                setMode('dashboard');
            } else {
                setMessage(`Sorry, no student named "${loginData.name.trim()}" was found in Class ${loginData.rollNo}. Please check your details or enroll first.`);
            }
        } catch (error) {
            setMessage('Login failed: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    if (mode === 'dashboard') {
        return (
            <div className="student-dashboard-portal">
                <div className="portal-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h2>Student Dashboard</h2>
                    <button className="btn btn-danger" onClick={() => { setMode('login'); setAuthenticatedUser(null); }}>Logout</button>
                </div>
                <Results student={authenticatedUser} />
            </div>
        );
    }

    if (mode === 'register') {
        return (
            <div className="portal-container">
                <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
                    <button className="btn btn-link" onClick={() => setMode('login')}>← Back to Login</button>
                </div>
                <StudentRegistry />
            </div>
        );
    }

    return (
        <div className="login-box animate-slide-up" style={{ margin: '0 auto' }}>
            <h2>Student Login</h2>
            <p style={{ textAlign: 'center', color: 'var(--muted)', marginBottom: '2rem' }}>Access your academic dashboard</p>

            {message && <div className={message.includes('success') ? 'success' : 'error'}>{message}</div>}

            <form onSubmit={handleLogin} className="login-form">
                <div className="form-group">
                    <label>Student Name</label>
                    <input
                        type="text"
                        className="form-control"
                        value={loginData.name}
                        onChange={(e) => setLoginData(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Enter your registered name"
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Class</label>
                    <select
                        className="form-control"
                        value={loginData.rollNo}
                        onChange={(e) => setLoginData(prev => ({ ...prev, rollNo: e.target.value }))}
                        required
                    >
                        <option value="">-- Select Your Class --</option>
                        {Array.from({ length: 12 }, (_, i) => (i + 1).toString()).map(c => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
                    {loading ? 'Entering Portal...' : 'Enter Student Portal'}
                </button>
            </form>

            <div className="auth-switch" style={{ marginTop: '2rem', textAlign: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
                <p>Don&apos;t have an account? <button className="btn-link" onClick={() => setMode('register')}>Create Account</button></p>
            </div>
        </div>
    );
}
