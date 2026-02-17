// src/components/TeacherPortal.jsx
import { useState, useEffect } from 'react';
import { authService, studentService, subjectService, marksService } from '../services/api';

export default function TeacherPortal() {
  const [view, setView] = useState('login'); // 'login' or 'marks'
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [token, setToken] = useState(null);
  const [teacher, setTeacher] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Marks upload state
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [marksForm, setMarksForm] = useState({ subjectId: '', marks: '' });
  const [submittedMarks, setSubmittedMarks] = useState([]);

  // Initialize subjects in database
  const initializeSubjects = async () => {
    const defaultSubjects = [
      { name: 'Mathematics', code: 'MATH' },
      { name: 'Hindi', code: 'HINDI' },
      { name: 'Physics', code: 'PHY' },
      { name: 'Chemistry', code: 'CHEM' },
      { name: 'Biology', code: 'BIO' },
      { name: 'English', code: 'ENG' }
    ];

    setMessage('Adding subjects to database...');
    let added = 0;

    for (const subject of defaultSubjects) {
      try {
        const response = await fetch('http://localhost:8081/api/subject', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(subject)
        });
        if (response.ok) added++;
      } catch (error) {
        console.error('Error adding subject:', error);
      }
    }

    if (added > 0) {
      setMessage(`✓ Added ${added} subjects! Refreshing...`);
      // Reload subjects
      const subjectsData = await subjectService.getAllSubjects();
      setSubjects(Array.isArray(subjectsData) ? subjectsData : []);
    }
  };

  // Load students and subjects when entering marks view
  useEffect(() => {
    if (view === 'marks' && token) {
      const loadData = async () => {
        try {
          const studentsData = await studentService.getAllStudents();
          const subjectsData = await subjectService.getAllSubjects();
          setStudents(Array.isArray(studentsData) ? studentsData : []);
          setSubjects(Array.isArray(subjectsData) ? subjectsData : []);

          // Auto-initialize subjects if empty
          if (!subjectsData || subjectsData.length === 0) {
            await initializeSubjects();
          }
        } catch (error) {
          console.error('Error loading data:', error);
        }
      };
      loadData();
    }
  }, [view, token]);

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData(prev => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await authService.login(loginData.username, loginData.password);

      if (response.token && response.role === 'TEACHER') {
        setToken(response.token);
        setTeacher({ username: response.username, role: response.role });
        setView('marks');
        setMessage('Login successful!');
      } else if (response.message) {
        setMessage(response.message);
      } else {
        setMessage('Only teachers can access this portal');
      }
    } catch (error) {
      setMessage('Login failed: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setToken(null);
    setTeacher(null);
    setView('login');
    setLoginData({ username: '', password: '' });
    setMessage('Logged out');
  };

  const handleMarksSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      if (!selectedStudent || !marksForm.subjectId || marksForm.marks === '') {
        setMessage('Please select student, subject, and enter marks');
        setLoading(false);
        return;
      }

      const result = await marksService.uploadMarks(
        selectedStudent.id,
        marksForm.subjectId,
        parseInt(marksForm.marks),
        token
      );

      if (result && result.id) {
        setMessage(`✓ Marks uploaded for ${selectedStudent.name}`);
        setSubmittedMarks(prev => [...prev, result]);
        setMarksForm({ subjectId: '', marks: '' });

        // Reload student marks
        const studentMarks = await marksService.getMarksByStudent(selectedStudent.id);
        if (studentMarks && Array.isArray(studentMarks)) {
          setSubmittedMarks(studentMarks);
        }
      } else {
        setMessage(result?.message || 'Failed to upload marks');
      }
    } catch (error) {
      setMessage('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="teacher-login-container">
        <div className="login-box">
          <h2>Teacher Login</h2>
          <form onSubmit={handleLogin} className="login-form">
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                name="username"
                value={loginData.username}
                onChange={handleLoginChange}
                placeholder="Teacher username"
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={loginData.password}
                onChange={handleLoginChange}
                placeholder="Password"
                required
              />
            </div>

            {message && <div className={`message ${message.includes('✓') ? 'success' : 'error'}`}>{message}</div>}

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="teacher-portal-container">
      <div className="portal-header">
        <h2>Teacher Portal - Upload Marks</h2>
        <p>Welcome, {teacher?.username}</p>
        <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
      </div>

      <div className="portal-content">
        <form onSubmit={handleMarksSubmit} className="marks-form">
          <div className="form-group">
            <label>Select Student *</label>
            <select
              value={selectedStudent?.id || ''}
              onChange={(e) => {
                const student = students.find(s => s.id === parseInt(e.target.value));
                setSelectedStudent(student);
                setSubmittedMarks([]);
                setMarksForm({ subjectId: '', marks: '' });
              }}
              required
            >
              <option value="">-- Choose a Student --</option>
              {students.map(student => (
                <option key={student.id} value={student.id}>
                  {student.name} (ID: {student.id})
                </option>
              ))}
            </select>
          </div>

          {selectedStudent && (
            <>
              <div className="student-info">
                <p><strong>Email:</strong> {selectedStudent.email}</p>
                <p><strong>Phone:</strong> {selectedStudent.phone || 'N/A'}</p>
              </div>

              <div className="form-group">
                <label>Subject *</label>
                <select
                  value={marksForm.subjectId}
                  onChange={(e) => setMarksForm(prev => ({ ...prev, subjectId: e.target.value }))}
                  required
                >
                  <option value="">-- Choose a Subject --</option>
                  {subjects.map(subject => (
                    <option key={subject.id} value={subject.id}>
                      {subject.name} ({subject.code})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Marks (0-100) *</label>
                <input
                  type="number"
                  value={marksForm.marks}
                  onChange={(e) => setMarksForm(prev => ({ ...prev, marks: e.target.value }))}
                  min="0"
                  max="100"
                  placeholder="Enter marks"
                  required
                />
              </div>

              {message && <div className={`message ${message.includes('✓') ? 'success' : 'error'}`}>{message}</div>}

              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Uploading...' : 'Upload Marks'}
              </button>
            </>
          )}
        </form>

        {submittedMarks.length > 0 && (
          <div className="marks-table">
            <h3>Marks for {selectedStudent?.name}</h3>
            <table>
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Code</th>
                  <th>Marks</th>
                </tr>
              </thead>
              <tbody>
                {submittedMarks.map(mark => (
                  <tr key={mark.id}>
                    <td>{mark.subjectName}</td>
                    <td>{mark.subjectCode}</td>
                    <td>{mark.marks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
