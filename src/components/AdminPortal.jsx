import { useState, useEffect } from 'react';
import { studentService, authService } from '../services/api';

export default function AdminPortal({ onNavigate }) {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loginData, setLoginData] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const [stats, setStats] = useState({ students: 0, teachers: 0, pending: 0 });
    const [view, setView] = useState('dashboard'); // 'dashboard', 'students', 'staff'
    const [students, setStudents] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isLoggedIn) {
            refreshAllData();
        }
    }, [isLoggedIn]);

    const refreshAllData = async () => {
        setLoading(true);
        try {
            const studentData = await studentService.getAllStudents();
            const userData = await authService.getAllUsers();

            if (Array.isArray(studentData)) {
                setStudents(studentData);
                setStats(prev => ({ ...prev, students: studentData.length }));
            }

            if (Array.isArray(userData)) {
                setUsers(userData);
                const teacherCount = userData.filter(u => u.role === 'TEACHER').length;
                setStats(prev => ({ ...prev, teachers: teacherCount }));
            }
        } catch (err) {
            console.error('Failed to sync management data', err);
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = (e) => {
        e.preventDefault();
        if (loginData.username === 'admin' && loginData.password === 'admin123') {
            setIsLoggedIn(true);
            setError('');
        } else {
            setError('Invalid admin credentials');
        }
    };

    if (isLoggedIn) {
        if (view === 'students') {
            return (
                <div className="admin-dashboard card animate-fade-in">
                    <div className="portal-header" style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between' }}>
                        <button className="btn btn-secondary" onClick={() => setView('dashboard')}>← Back</button>
                        <h2>Student Registry Management</h2>
                        <button className="btn btn-outline" onClick={refreshAllData} disabled={loading}>
                            {loading ? '...' : '↻ Refresh'}
                        </button>
                    </div>
                    <div className="table-responsive">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Class</th>
                                    <th>Roll No</th>
                                </tr>
                            </thead>
                            <tbody>
                                {students.map(s => (
                                    <tr key={s.id}>
                                        <td>{s.id}</td>
                                        <td>{s.name}</td>
                                        <td>{s.studentClass}</td>
                                        <td>{s.studentNumber}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            );
        }

        if (view === 'staff') {
            return (
                <div className="admin-dashboard card animate-fade-in">
                    <div className="portal-header" style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between' }}>
                        <button className="btn btn-secondary" onClick={() => setView('dashboard')}>← Back</button>
                        <h2>Staff Account Management</h2>
                        <button className="btn btn-outline" onClick={refreshAllData} disabled={loading}>
                            {loading ? '...' : '↻ Refresh'}
                        </button>
                    </div>
                    <div className="table-responsive">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Username</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Assignments</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(u => (
                                    <tr key={u.id}>
                                        <td>{u.id}</td>
                                        <td>{u.username}</td>
                                        <td>{u.email}</td>
                                        <td><span className={`badge badge-${u.role?.toLowerCase()}`}>{u.role}</span></td>
                                        <td>
                                            {u.classTeacherOf && `Teacher of ${u.classTeacherOf}`}
                                            {!u.classTeacherOf && 'System Admin'}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            );
        }

        if (view === 'logs') {
            return (
                <div className="admin-dashboard card animate-fade-in">
                    <div className="portal-header" style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between' }}>
                        <button className="btn btn-secondary" onClick={() => setView('dashboard')}>← Back</button>
                        <h2>System Security Logs</h2>
                    </div>
                    <div className="card" style={{ background: '#0f172a', color: '#10b981', fontFamily: 'monospace', padding: '1.5rem', fontSize: '0.9rem' }}>
                        <div style={{ marginBottom: '5px' }}>[2026-02-17 23:25:10] CRITICAL: System Audit Started</div>
                        <div style={{ marginBottom: '5px' }}>[2026-02-17 23:22:45] INFO: Admin login successful from 127.0.0.1</div>
                        <div style={{ marginBottom: '5px' }}>[2026-02-17 23:20:12] WARN: Failed login attempt for user 'guest'</div>
                        <div style={{ marginBottom: '5px' }}>[2026-02-17 23:15:00] INFO: Database connection pool healthy</div>
                        <div style={{ marginBottom: '5px' }}>[2026-02-17 22:45:30] INFO: Student record ID:7 (ankit) updated</div>
                        <div style={{ color: '#64748b' }}>--- End of Recent Logs ---</div>
                    </div>
                </div>
            );
        }

        return (
            <div className="admin-dashboard card animate-fade-in">
                <div className="portal-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <div>
                        <h2>System Console (Admin)</h2>
                        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Welcome back, System Administrator</p>
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button className="btn btn-outline" onClick={refreshAllData} disabled={loading}>
                            {loading ? 'Syncing...' : '↻ Sync Data'}
                        </button>
                        <button className="btn btn-danger" onClick={() => setIsLoggedIn(false)}>Logout</button>
                    </div>
                </div>

                <div className="admin-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
                    <div className="card" style={{ textAlign: 'center', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid #6366f1' }}>
                        <h4 style={{ color: 'var(--muted)' }}>Live Students</h4>
                        <h2 style={{ fontSize: '2.5rem', margin: '10px 0' }}>{stats.students}</h2>
                    </div>
                    <div className="card" style={{ textAlign: 'center', background: 'rgba(20, 184, 166, 0.1)', border: '1px solid #14b8a6' }}>
                        <h4 style={{ color: 'var(--muted)' }}>Staff Members</h4>
                        <h2 style={{ fontSize: '2.5rem', margin: '10px 0' }}>{stats.teachers}</h2>
                    </div>
                    <div className="card" style={{ textAlign: 'center' }}>
                        <h4 style={{ color: 'var(--muted)' }}>Pending Checks</h4>
                        <h2 style={{ fontSize: '2.5rem', margin: '10px 0', color: 'var(--accent)' }}>{stats.pending}</h2>
                    </div>
                </div>

                <div className="admin-actions card">
                    <h3>Management Controls</h3>
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
                        <button
                            className="btn btn-primary"
                            style={{ backgroundColor: '#6366f1' }}
                            onClick={() => setView('students')}
                        >
                            Manage Students List
                        </button>
                        <button
                            className="btn btn-primary"
                            style={{ backgroundColor: '#14b8a6' }}
                            onClick={() => setView('staff')}
                        >
                            Manage Staff Accounts
                        </button>
                        <button
                            className={`btn btn-primary`}
                            style={{ backgroundColor: '#64748b' }}
                            onClick={() => setView('logs')}
                        >
                            System Security Logs
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="login-box animate-slide-up" style={{ margin: '0 auto' }}>
            <h2>Admin Security Login</h2>
            <p style={{ textAlign: 'center', color: 'var(--muted)', marginBottom: '2rem', fontSize: '0.9rem' }}>Restricted access for system administrators</p>

            {error && <div className="error" style={{ marginBottom: '1rem' }}>{error}</div>}

            <form onSubmit={handleLogin} className="login-form">
                <div className="form-group">
                    <label>Admin Username</label>
                    <input
                        type="text"
                        className="form-control"
                        value={loginData.username}
                        onChange={(e) => setLoginData(prev => ({ ...prev, username: e.target.value }))}
                        placeholder="e.g. admin"
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Security Password</label>
                    <input
                        type="password"
                        className="form-control"
                        value={loginData.password}
                        onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                        placeholder="••••••••"
                        required
                    />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', backgroundColor: '#6366f1', height: '50px' }}>
                    Verify & Grant Access
                </button>
                <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                    <button 
                        type="button" 
                        className="btn-link" 
                        onClick={() => onNavigate('forgot-password')} 
                        style={{ background: 'none', border: 'none', color: '#6366f1', textDecoration: 'underline', cursor: 'pointer' }}
                    >
                        Forgot Password?
                    </button>
                </div>
            </form>
        </div>
    );
}
