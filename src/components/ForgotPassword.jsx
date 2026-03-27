import { useState } from 'react';
import { authService } from '../services/api';

export default function ForgotPassword({ onBack }) {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        newPassword: '',
        confirmPassword: ''
    });
    const [message, setMessage] = useState({ status: '', text: '' });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (formData.newPassword !== formData.confirmPassword) {
            setMessage({ status: 'error', text: 'Passwords do not match!' });
            return;
        }

        setLoading(true);
        setMessage({ status: '', text: '' });

        try {
            const result = await authService.resetPassword(
                formData.username,
                formData.email,
                formData.newPassword
            );
            setMessage({ status: 'success', text: 'Password reset successfully!' });
            setFormData({ username: '', email: '', newPassword: '', confirmPassword: '' });
        } catch (err) {
            setMessage({ status: 'error', text: err.message || 'Failed to reset password.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-box animate-slide-up" style={{ maxWidth: '450px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔐</div>
                <h2>Reset Your Password</h2>
                <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
                    Verify your identity to choose a new password
                </p>
            </div>

            {message.text && (
                <div className={`message ${message.status}`} style={{
                    padding: '1rem',
                    borderRadius: '8px',
                    marginBottom: '1.5rem',
                    textAlign: 'center',
                    background: message.status === 'success' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                    color: message.status === 'success' ? '#22c55e' : '#ef4444',
                    border: `1px solid ${message.status === 'success' ? '#22c55e' : '#ef4444'}`
                }}>
                    {message.text}
                </div>
            )}

            <form onSubmit={handleSubmit} className="login-form">
                <div className="form-group">
                    <label>Username</label>
                    <input
                        type="text"
                        name="username"
                        className="form-control"
                        value={formData.username}
                        onChange={handleChange}
                        placeholder="Enter your username"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Email Address</label>
                    <input
                        type="email"
                        name="email"
                        className="form-control"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your registered email"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>New Password</label>
                    <input
                        type="password"
                        name="newPassword"
                        className="form-control"
                        value={formData.newPassword}
                        onChange={handleChange}
                        placeholder="••••••••"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Confirm New Password</label>
                    <input
                        type="password"
                        name="confirmPassword"
                        className="form-control"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder="••••••••"
                        required
                    />
                </div>

                <button 
                    type="submit" 
                    className="btn btn-primary" 
                    style={{ width: '100%', marginTop: '1.5rem', height: '50px' }}
                    disabled={loading}
                >
                    {loading ? 'Processing...' : 'Reset Password'}
                </button>

                <button 
                    type="button" 
                    className="btn btn-outline" 
                    style={{ width: '100%', marginTop: '1rem' }}
                    onClick={onBack}
                >
                    Back to Login
                </button>
            </form>
        </div>
    );
}
