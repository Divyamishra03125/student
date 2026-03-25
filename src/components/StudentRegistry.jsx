// src/components/StudentRegistry.jsx
import { useState, useEffect } from 'react';
import { studentService, subjectService, authService } from '../services/api';

// Default subjects to show when backend is not available
const DEFAULT_SUBJECTS = [
  { id: 1, name: 'Mathematics', code: 'MATH' },
  { id: 2, name: 'Hindi', code: 'HINDI' },
  { id: 3, name: 'English', code: 'ENG' },
  { id: 4, name: 'Science', code: 'SCI' },
  { id: 5, name: 'Social Science', code: 'SST' },
  { id: 6, name: 'History', code: 'HIST' },
  { id: 7, name: 'Geography', code: 'GEOG' },
  { id: 8, name: 'Civics', code: 'CIV' },
  { id: 9, name: 'Computer', code: 'COMP' },
  { id: 10, name: 'Sanskrit', code: 'SANS' },
  { id: 11, name: 'Art Education', code: 'ART' },
  { id: 12, name: 'Physical Education', code: 'PE' },
  { id: 13, name: 'Physics', code: 'PHY' },
  { id: 14, name: 'Chemistry', code: 'CHEM' },
  { id: 15, name: 'Biology', code: 'BIO' },
  { id: 16, name: 'Political Science', code: 'POL' },
  { id: 17, name: 'Economics', code: 'ECO' },
  { id: 18, name: 'Information Technology', code: 'IT' }
];

const NUMERIC_CLASSES = Array.from({ length: 12 }, (_, i) => (i + 1).toString());

export default function StudentRegistry() {
  const [student, setStudent] = useState({
    name: '',
    studentClass: '',
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [registered, setRegistered] = useState(false);

  const handleStudentChange = (e) => {
    const { name, value } = e.target;
    setStudent(prev => ({ ...prev, [name]: value }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      // Create transparent auth account
      const uniqueId = Date.now();
      const tempUser = `student_${uniqueId}`;
      const tempEmail = `${tempUser}@school.com`;
      const tempPass = 'Student@123';

      const registrationInfo = { ...student }; // Keep copy for success message

      const authResponse = await authService.register(tempUser, tempEmail, tempPass, tempPass, 'USER');

      if (authResponse.token) {
        const studentData = {
          name: registrationInfo.name.trim(),
          studentClass: registrationInfo.studentClass.trim(),
          studentNumber: uniqueId.toString(),
          email: tempEmail,
          admissionNumber: `ADM${uniqueId}`,
          parentName: 'N/A',
          dob: '2010-01-01',
          gender: 'Not Specified'
        };

        const createdStudent = await studentService.createStudent(studentData, authResponse.token);

        if (createdStudent && createdStudent.id) {
          setMessage(`✓ Successfully Enrolled! You can now login as "${registrationInfo.name}" in Class ${registrationInfo.studentClass}.`);
          setStudent({ name: '', studentClass: '' });
          setRegistered(true);
        } else {
          setMessage('Failed to create student record');
        }
      }
    } catch (error) {
      setMessage('Error: ' + (error.message || 'Registration failed'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="registry-container animate-fade-in">
      <div className="registry-header">
        <img
          src="https://digitallearning.eletsonline.com/wp-content/uploads/2020/07/Kendriya-Vidyalaya-Sangathan.jpg"
          alt="KVS Logo"
          className="logo-round"
        />
        <h2>Instant Student Enrollment</h2>
        <p>Register using just your name and class</p>
      </div>

      {registered ? (
        <div className="success-message animate-fade-in" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem', animation: 'bounce 1s' }}>🎉</div>
          <h3 style={{ color: '#22c55e', marginBottom: '0.5rem' }}>Registration Successful!</h3>
          <p>{message}</p>
          <button className="btn btn-primary" onClick={() => window.location.reload()}>
            Register Another Student
          </button>
        </div>
      ) : (
        <form onSubmit={handleRegister} className="registry-form">
          <div className="form-group">
            <label>Student Full Name</label>
            <input
              type="text"
              name="name"
              value={student.name}
              onChange={handleStudentChange}
              placeholder="e.g. Divya Mishra"
              required
            />
          </div>

          <div className="form-group">
            <label>Class</label>
            <select
              name="studentClass"
              value={student.studentClass}
              onChange={handleStudentChange}
              required
              className="form-control"
            >
              <option value="">-- Select Class --</option>
              {Array.from({ length: 12 }, (_, i) => (i + 1).toString()).map((cls) => (
                <option key={cls} value={cls}>Class {cls}</option>
              ))}
            </select>
          </div>

          {message && <div className={`message ${message.includes('✓') ? 'success' : 'error'}`}>{message}</div>}

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1.5rem' }} disabled={loading}>
            {loading ? 'Processing...' : 'Complete Registration'}
          </button>
        </form>
      )}
    </div>
  );
}
