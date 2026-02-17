import { useEffect, useState } from 'react';

export default function StudentForm({ onStudentAdded, editingStudent, onStudentUpdated, onCancelEdit }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!name.trim() || !email.trim()) {
      setError('Name and email are required');
      return;
    }

    setLoading(true);
    try {
      if (editingStudent && onStudentUpdated) {
        await onStudentUpdated(editingStudent.id, { name: name.trim(), email: email.trim() });
      } else {
        await onStudentAdded({ name: name.trim(), email: email.trim() });
      }
      setName('');
      setEmail('');
    } catch (err) {
      setError(err.message || 'Failed to save student');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setName('');
    setEmail('');
    setError('');
    if (onCancelEdit) onCancelEdit();
  };

  useEffect(() => {
    if (editingStudent) {
      setName(editingStudent.name || '');
      setEmail(editingStudent.email || '');
    }
  }, [editingStudent]);

  return (
    <div className="card">
      <h2>Add Student</h2>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={loading}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            required
          />
        </div>
        <div className="actions">
          <button type="submit" disabled={loading}>
            {loading ? (editingStudent ? 'Saving...' : 'Adding...') : (editingStudent ? 'Save Changes' : 'Add Student')}
          </button>
          <button
            type="button"
            className="secondary"
            onClick={handleClear}
            disabled={loading}
          >
            {editingStudent ? 'Cancel' : 'Clear'}
          </button>
        </div>
      </form>
    </div>
  );
}
