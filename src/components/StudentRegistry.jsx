// src/components/StudentRegistry.jsx
import { useState, useEffect } from 'react';
import { studentService, subjectService, authService } from '../services/api';

// Default subjects to show when backend is not available
const DEFAULT_SUBJECTS = [
  { id: 1, name: 'Mathematics', code: 'MATH' },
  { id: 2, name: 'Hindi', code: 'HINDI' },
  { id: 3, name: 'Physics', code: 'PHY' },
  { id: 4, name: 'Chemistry', code: 'CHEM' },
  { id: 5, name: 'Biology', code: 'BIO' },
  { id: 6, name: 'English', code: 'ENG' }
];

export default function StudentRegistry() {
  const [student, setStudent] = useState({ name: '', email: '', phone: '', address: '' });
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [subjects, setSubjects] = useState(DEFAULT_SUBJECTS); // Start with default subjects
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [registered, setRegistered] = useState(false);

  // Try to load subjects from backend, fallback to defaults
  useEffect(() => {
    const loadSubjects = async () => {
      try {
        const data = await subjectService.getAllSubjects();
        if (Array.isArray(data) && data.length > 0) {
          setSubjects(data);
        }
        // If backend returns empty or fails, keep DEFAULT_SUBJECTS
      } catch (error) {
        // Keep DEFAULT_SUBJECTS on error
        console.log('Using default subjects (backend not available)');
      }
    };
    loadSubjects();
  }, []);

  const handleStudentChange = (e) => {
    const { name, value } = e.target;
    setStudent(prev => ({ ...prev, [name]: value }));
  };

  const handleSubjectToggle = (subjectId) => {
    setSelectedSubjects(prev =>
      prev.includes(subjectId)
        ? prev.filter(id => id !== subjectId)
        : [...prev, subjectId]
    );
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      // Register as student user (no specific role, defaults to USER)
      const username = student.email.split('@')[0] + '_' + Date.now();
      const password = 'Temp@' + Math.random().toString(36).slice(-8);

      // First, auto-register the student account
      const authResponse = await authService.register(
        username,
        student.email,
        password,
        password,
        'USER'
      );

      if (authResponse.token) {
        // Now create the student record with the token
        const studentData = {
          name: student.name,
          email: student.email,
          phone: student.phone,
          address: student.address
        };

        const createdStudent = await studentService.createStudent(studentData, authResponse.token);

        if (createdStudent && createdStudent.id) {
          setMessage(`✓ Registration successful! Your username: ${username}`);
          setStudent({ name: '', email: '', phone: '', address: '' });
          setSelectedSubjects([]);
          setRegistered(true);
        } else {
          setMessage('Failed to create student record');
        }
      } else {
        setMessage(authResponse.message || 'Registration failed');
      }
    } catch (error) {
      setMessage('Error: ' + (error.message || 'Registration failed'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="registry-container">
      <div className="registry-header">
        <h2>Student Registration</h2>
        <p>Register as a student and select your subjects</p>
      </div>

      {registered ? (
        <div className="success-message">
          {message}
          <button className="btn btn-primary" onClick={() => window.location.reload()}>
            Back to Form
          </button>
        </div>
      ) : (
        <form onSubmit={handleRegister} className="registry-form">
          <div className="form-group">
            <label>Name *</label>
            <input
              type="text"
              name="name"
              value={student.name}
              onChange={handleStudentChange}
              placeholder="Full Name"
              required
            />
          </div>

          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={student.email}
              onChange={handleStudentChange}
              placeholder="your@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input
              type="tel"
              name="phone"
              value={student.phone}
              onChange={handleStudentChange}
              placeholder="Phone Number"
            />
          </div>

          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              name="address"
              value={student.address}
              onChange={handleStudentChange}
              placeholder="Your Address"
            />
          </div>

          <div className="form-group">
            <label>Select Subjects</label>
            <div className="subjects-list">
              {subjects.length > 0 ? (
                subjects.map(subject => (
                  <label key={subject.id} className="subject-checkbox">
                    <input
                      type="checkbox"
                      checked={selectedSubjects.includes(subject.id)}
                      onChange={() => handleSubjectToggle(subject.id)}
                    />
                    <span>{subject.name} ({subject.code})</span>
                  </label>
                ))
              ) : (
                <p className="no-subjects">No subjects available</p>
              )}
            </div>
          </div>

          {message && <div className={`message ${message.includes('✓') ? 'success' : 'error'}`}>{message}</div>}

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
      )}
    </div>
  );
}
