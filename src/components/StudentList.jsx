import { useEffect, useState } from 'react';
import { studentService } from '../services/studentService';

function avatarDataURI(name) {
  const initials = (name || '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('') || '?';

  const bg = stringToColor(name || '');
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'>
    <rect width='100%' height='100%' rx='999' fill='${bg}'/>
    <text x='50%' y='50%' font-family='Segoe UI, Roboto, Arial' font-size='16' fill='#fff' dominant-baseline='middle' text-anchor='middle'>${initials}</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function stringToColor(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = str.charCodeAt(i) + ((h << 5) - h);
  }
  const hue = Math.abs(h) % 360;
  return `hsl(${hue} 60% 45%)`;
}

export default function StudentList({ students, onRefresh, onEdit }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadStudents = async () => {
      try {
        setLoading(true);
        setError('');
        await onRefresh();
      } catch (err) {
        setError(err.message || 'Failed to load students');
      } finally {
        setLoading(false);
      }
    };

    loadStudents();
  }, [onRefresh]);

  if (loading) {
    return (
      <div className="card">
        <h2>Student List</h2>
        <div className="empty">Loading students...</div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Student List</h2>
      {error && <div className="error">{error}</div>}
      {students.length === 0 ? (
        <div className="empty">No students yet — add one using the form.</div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th style={{ width: '70px' }}>ID</th>
                <th style={{ width: '80px' }}>Roll No</th>
                <th style={{ width: '80px' }}>Avatar</th>
                <th>Name</th>
                <th>Email</th>
                <th style={{ width: '170px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.studentNumber || '-'}</td>
                  <td className="avatar-cell">
                    <div className="avatar">
                      <img
                        src={avatarDataURI(student.name)}
                        alt={`${student.name} avatar`}
                      />
                    </div>
                  </td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>
                    <div className="row-actions">
                      <button className="btn-edit" onClick={() => onEdit && onEdit(student)}>Edit</button>
                      <button className="btn-delete" onClick={async () => {
                        if (!confirm(`Delete student ${student.name}?`)) return;
                        try {
                          setLoading(true);
                          await studentService.deleteStudent(student.id);
                          await onRefresh();
                        } catch (err) {
                          setError(err.message || 'Failed to delete');
                        } finally {
                          setLoading(false);
                        }
                      }}>Delete</button>
                      <button className="secondary" onClick={() => onRefresh && onRefresh() && (window.location.hash = `#profile-${student.id}`) || (onRefresh && null)}>View</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
