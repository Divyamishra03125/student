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
  const [showPassword, setShowPassword] = useState(false);

  // Class filtering
  const [availableClasses, setAvailableClasses] = useState([]);
  const [selectedClassFilter, setSelectedClassFilter] = useState('');

  // Marks upload state
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [studentSearch, setStudentSearch] = useState('');
  const [marksForm, setMarksForm] = useState({ subjectId: '', internalMarks: '', externalMarks: '' });
  const [submittedMarks, setSubmittedMarks] = useState([]);

  const [subView, setSubView] = useState('marks'); // 'marks' or 'students'

  // Initialize subjects in database
  const initializeSubjects = async (currentToken) => {
    const defaultSubjects = [
      { name: 'Mathematics', code: 'MATH' },
      { name: 'Hindi', code: 'HINDI' },
      { name: 'English', code: 'ENG' },
      { name: 'Science', code: 'SCI' },
      { name: 'Social Science', code: 'SST' },
      { name: 'History', code: 'HIST' },
      { name: 'Geography', code: 'GEOG' },
      { name: 'Civics', code: 'CIV' },
      { name: 'Computer', code: 'COMP' },
      { name: 'Sanskrit', code: 'SANS' },
      { name: 'Art Education', code: 'ART' },
      { name: 'Physical Education', code: 'PE' },
      { name: 'Physics', code: 'PHY' },
      { name: 'Chemistry', code: 'CHEM' },
      { name: 'Biology', code: 'BIO' },
      { name: 'Political Science', code: 'POL' },
      { name: 'Economics', code: 'ECO' },
      { name: 'Information Technology', code: 'IT' }
    ];

    setMessage('Adding subjects to database...');
    let added = 0;

    for (const subject of defaultSubjects) {
      try {
        await subjectService.createSubject(subject, currentToken);
        added++;
      } catch (error) {
        console.error('Error adding subject:', error);
      }
    }

    if (added > 0) {
      setMessage(`✓ Added ${added} subjects! Refreshing...`);
      // Reload subjects
      const subjectsData = await subjectService.getAllSubjects();
      setSubjects(Array.isArray(subjectsData) ? subjectsData : []);

      // Clear message after 2 seconds
      setTimeout(() => setMessage(''), 2000);
    } else {
      setMessage('Could not add subjects. Please try adding them manually if needed.');
    }
  };

  // Helper to parse JWT
  const parseJwt = (token) => {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(atob(base64).split('').map(function (c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
      return JSON.parse(jsonPayload);
    } catch (e) {
      return {};
    }
  };

  // Helper for robust class comparison (handles "9" vs "Class 9")
  const isMatch = (val1, val2) => {
    if (!val1 || !val2) return false;
    const v1 = String(val1).toLowerCase().replace('class', '').trim();
    const v2 = String(val2).toLowerCase().replace('class', '').trim();
    return v1 === v2;
  };

  // Load students data
  const loadStudentsData = async (filter = selectedClassFilter) => {
    if (!token) return;
    try {
      setLoading(true);
      console.log("Syncing absolute registry...");

      // FETCH ALL STUDENTS (The most reliable way to find anyone)
      const data = await studentService.getAllStudents();

      if (Array.isArray(data)) {
        setStudents(data);
        const matchCount = data.filter(s => isMatch(s.studentClass, filter)).length;
        console.log(`Synced ${data.length} students. Found ${matchCount} matches for Class ${filter}`);
      } else {
        console.error("Registry sync failed: Not an array", data);
        setStudents([]);
      }
    } catch (error) {
      console.error('Registry sync error:', error);
      setMessage('Registry sync failed. Please refresh.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (view === 'marks' && token) {
      loadStudentsData();
    }
  }, [selectedClassFilter, availableClasses, view, token]);



  // Initial portal setup for classes and subjects
  useEffect(() => {
    if (view === 'marks' && token) {
      const initPortalData = async () => {
        try {
          const payload = parseJwt(token);
          const assignedClassesStr = payload.assignedClasses;
          const legacyClass = payload.classTeacherOf;

          // UNLOCKED: Always allow selecting from Class 1-12
          const allPossible = Array.from({ length: 12 }, (_, i) => (i + 1).toString());
          setAvailableClasses(allPossible);

          // Auto-select the teacher's primary class if it's the first login
          if (!selectedClassFilter) {
            if (assignedClassesStr && assignedClassesStr.length > 0) {
              setSelectedClassFilter(assignedClassesStr.split(',')[0]);
            } else if (legacyClass) {
              setSelectedClassFilter(legacyClass);
            }
          }

          setMessage('Portal Access: Unrestricted (Viewing All Classes)');
          setTimeout(() => setMessage(''), 5000);



          const subjectsData = await subjectService.getAllSubjects();
          setSubjects(Array.isArray(subjectsData) ? subjectsData : []);

          if (!subjectsData || subjectsData.length === 0) {
            await initializeSubjects(token);
          }
        } catch (error) {
          console.error('Portal setup error:', error);
        }
      };
      initPortalData();
    }
  }, [view, token]);

  // Ensure subjects is always an array
  const safeSubjects = Array.isArray(subjects) ? subjects : [];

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

        // Decode token to get extra info if needed for state immediately
        const payload = parseJwt(response.token);

        setTeacher({
          username: response.username,
          role: response.role,
          classTeacherOf: payload.classTeacherOf
        });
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
      if (!selectedStudent || !marksForm.subjectId || marksForm.internalMarks === '' || marksForm.externalMarks === '') {
        setMessage('Please select student, subject, and enter both internal and external marks');
        setLoading(false);
        return;
      }

      const result = await marksService.uploadMarks(
        selectedStudent.id,
        marksForm.subjectId,
        parseInt(marksForm.internalMarks),
        parseInt(marksForm.externalMarks),
        token
      );

      if (result && result.id) {
        setMessage(`✓ Marks uploaded for ${selectedStudent.name}`);
        setSubmittedMarks(prev => [...prev, result]);
        setMarksForm({ subjectId: '', internalMarks: '', externalMarks: '' });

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

  const [registerData, setRegisterData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'register'

  // ... (keep useEffect)

  const handleRegisterChange = (e) => {
    const { name, value } = e.target;
    setRegisterData(prev => ({ ...prev, [name]: value }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    if (registerData.password !== registerData.confirmPassword) {
      setMessage('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      // If we only have one class teacher assignment, we can treat it as both fields
      const effectiveAssigned = registerData.classTeacherOf || '';

      const response = await authService.register(
        registerData.username,
        registerData.email,
        registerData.password,
        registerData.confirmPassword,
        'TEACHER',
        '', // Removed subject specialization
        registerData.classTeacherOf,
        effectiveAssigned // Pass as assignedClasses for backend compatibility
      );

      if (response && response.token) {
        setMessage('Registration successful! Logging in...');
        // Auto-login
        setToken(response.token);
        setTeacher({ username: response.username, role: response.role });
        setView('marks');
        setMessage('Welcome!');
        setAuthMode('login'); // Switch to login mode for future logouts
      } else {
        setMessage(response.message || 'Registration failed');
      }
    } catch (error) {
      setMessage('Registration failed: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    if (authMode === 'register') {
      return (
        <div className="teacher-login-container">
          <div className="login-box">
            <h2>Teacher Registration</h2>
            <p className="subtitle">First Teacher Setup</p>
            <form onSubmit={handleRegister} className="login-form">
              <div className="form-group">
                <label>Username</label>
                <input
                  type="text"
                  name="username"
                  value={registerData.username}
                  onChange={handleRegisterChange}
                  placeholder="Choose a username"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={registerData.email}
                  onChange={handleRegisterChange}
                  placeholder="Enter email"
                  required
                />
              </div>

              <div className="form-group">
                <label>Password</label>
                <div className="password-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={registerData.password}
                    onChange={handleRegisterChange}
                    placeholder="Create password"
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle-btn"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>



              <div className="form-group">
                <label>Confirm Password</label>
                <div className="password-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={registerData.confirmPassword}
                    onChange={handleRegisterChange}
                    placeholder="Confirm password"
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle-btn"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label>Class Teacher Of (One Class only)</label>
                <select
                  name="classTeacherOf"
                  value={registerData.classTeacherOf || ''}
                  onChange={handleRegisterChange}
                  className="form-control"
                >
                  <option value="">-- Select Class --</option>
                  {Array.from({ length: 12 }, (_, i) => (i + 1).toString()).map(cls => (
                    <option key={cls} value={cls}>Class {cls}</option>
                  ))}
                </select>
                <small style={{ display: 'block', marginBottom: '15px', color: '#aaa' }}>
                  Select the ONE class where you are the designated Class Teacher.
                </small>
              </div>





              {message && <div className={`message ${message.includes('successful') ? 'success' : 'error'}`}>{message}</div>}

              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Registering...' : 'Register Teacher'}
              </button>

              <div className="auth-switch">
                <p>Already have an account? <button type="button" className="btn-link" onClick={() => setAuthMode('login')}>Login</button></p>
              </div>
            </form>
          </div >
        </div >
      );
    }

    // Login Mode
    return (
      <div className="teacher-login-container">
        <div className="login-box">
          <h2>Teacher Login</h2>
          <form onSubmit={handleLogin} className="login-form">
            {/* Same login form */}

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
              <div className="password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={loginData.password}
                  onChange={handleLoginChange}
                  placeholder="Password"
                  required
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <div style={{ textAlign: 'right', marginTop: '5px' }}>
                <button
                  type="button"
                  className="btn-link"
                  style={{ fontSize: '0.85rem', color: 'var(--muted)', background: 'none', border: 'none', cursor: 'pointer' }}
                  onClick={() => alert('Please contact the administrator to reset your password.')}
                >
                  Forgot Password?
                </button>
              </div>
            </div>

            {message && <div className={`message ${message.includes('successful') ? 'success' : 'error'}`}>{message}</div>}

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>

            <div className="auth-switch">
              <p>Don&apos;t have an account? <button type="button" className="btn-link" onClick={() => setAuthMode('register')}>Register</button></p>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="teacher-portal-container">
      <div className="portal-header">
        <div className="teacher-info-block">
          <h2>Teacher Portal</h2>
          <p>Welcome, <strong>{teacher?.username}</strong></p>
          {teacher?.classTeacherOf && (
            <span className="badge-academic">
              Class Teacher of {teacher.classTeacherOf}
            </span>
          )}
        </div>
        <div className="portal-nav-actions">
          <button
            className={`btn ${subView === 'marks' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setSubView('marks')}
          >
            Upload Marks
          </button>
          <button
            className={`btn ${subView === 'students' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setSubView('students')}
          >
            Student List
          </button>
          <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div className="portal-content">
        {subView === 'marks' ? (
          <div className="marks-workflow">
            {/* Step 1: Class Selection */}
            <div className="workflow-step-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <h3>1. Select Class</h3>
                <button
                  className="btn-link"
                  style={{ fontSize: '0.8rem' }}
                  onClick={() => loadStudentsData()}
                  disabled={loading}
                >
                  {loading ? 'Refreshing...' : '↻ Refresh Data'}
                </button>
              </div>
              <select
                className="form-control"
                value={selectedClassFilter}
                onChange={(e) => {
                  setSelectedClassFilter(e.target.value);
                  setSelectedStudent(null);
                }}
                style={{ cursor: 'pointer' }}
              >
                <option value="">-- Choose Class --</option>
                {availableClasses.map(cls => (
                  <option key={cls} value={cls}>Class {cls}</option>
                ))}
              </select>
            </div>

            {/* Step 2: Student List */}
            {selectedClassFilter && !selectedStudent && (
              <div className="workflow-step-card animate-fade-in">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <button
                      className="btn-back-square"
                      onClick={() => setSelectedClassFilter('')}
                      title="Back to Class Selection"
                    >
                      ←
                    </button>
                    <h3 style={{ margin: 0 }}>2. Select Student (Class {selectedClassFilter})</h3>
                  </div>
                  <span className="count-badge">{students.filter(s => isMatch(s.studentClass, selectedClassFilter)).length} Students Found</span>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="🔍 Search student by name..."
                    value={studentSearch}
                    onChange={(e) => setStudentSearch(e.target.value)}
                    style={{ background: 'rgba(15, 23, 42, 0.4)', borderRadius: '12px' }}
                  />
                </div>

                <div className="student-selection-grid">
                  {students
                    .filter(s => isMatch(s.studentClass, selectedClassFilter))
                    .filter(s => s.name.toLowerCase().includes(studentSearch.toLowerCase()))
                    .map(student => (
                      <div
                        key={student.id}
                        className="student-selection-item"
                        onClick={() => {
                          setSelectedStudent(student);
                          setSubmittedMarks([]);
                          setMarksForm({ subjectId: '', internalMarks: '', externalMarks: '' });
                        }}
                      >
                        <div className="student-avatar">{student.name.charAt(0)}</div>
                        <div className="student-details">
                          <strong>{student.name}</strong>
                          <span>Roll: {student.studentNumber || 'N/A'}</span>
                        </div>
                        <button className="btn-select">Enter Marks</button>
                      </div>
                    ))}
                  {students.filter(s => isMatch(s.studentClass, selectedClassFilter)).length === 0 && (
                    <div className="empty-state">No students registered in Class {selectedClassFilter}</div>
                  )}
                </div>
              </div>
            )}

            {/* Step 3: Marks Form */}
            {selectedStudent && (
              <div className="workflow-step-card animate-fade-in">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <button
                      className="btn-back-square"
                      onClick={() => setSelectedStudent(null)}
                      title="Back to Student List"
                    >
                      ←
                    </button>
                    <h3 style={{ margin: 0 }}>3. Upload Marks for {selectedStudent.name}</h3>
                  </div>
                </div>

                <form onSubmit={handleMarksSubmit} className="marks-form">
                  <div className="student-preview-header">
                    <p><strong>Roll No:</strong> {selectedStudent.studentNumber || 'N/A'}</p>
                    <p><strong>Class:</strong> {selectedStudent.studentClass || 'N/A'}</p>
                    <p><strong>Adm No:</strong> {selectedStudent.admissionNumber || 'N/A'}</p>
                  </div>

                  <div className="form-group">
                    <label>Subject *</label>
                    <select
                      value={marksForm.subjectId}
                      onChange={(e) => setMarksForm(prev => ({ ...prev, subjectId: e.target.value }))}
                      required
                    >
                      <option value="">-- Choose a Subject --</option>
                      {safeSubjects.map(subject => (
                        <option key={subject.id} value={subject.id}>
                          {subject.name} ({subject.code})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <div className="form-group" style={{ flex: 1 }}>
                      <label>Internal (Max 30) *</label>
                      <input
                        type="number"
                        value={marksForm.internalMarks}
                        onChange={(e) => setMarksForm(prev => ({ ...prev, internalMarks: e.target.value }))}
                        min="0"
                        max="30"
                        placeholder="0-30"
                        required
                      />
                    </div>

                    <div className="form-group" style={{ flex: 1 }}>
                      <label>External (Max 70) *</label>
                      <input
                        type="number"
                        value={marksForm.externalMarks}
                        onChange={(e) => setMarksForm(prev => ({ ...prev, externalMarks: e.target.value }))}
                        min="0"
                        max="70"
                        placeholder="0-70"
                        required
                      />
                    </div>
                  </div>

                  {message && <div className={`message ${message.includes('✓') ? 'success' : 'error'}`}>{message}</div>}

                  <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', marginTop: '10px' }}>
                    {loading ? 'Uploading...' : 'Confirm & Upload Marks'}
                  </button>
                </form>

                {submittedMarks.length > 0 && (
                  <div className="marks-table" style={{ marginTop: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                      <h3>Uploaded Marks History</h3>
                      <button className="btn-link" onClick={() => setSelectedStudent(null)} style={{ fontSize: '0.85rem' }}>Select Another Student</button>
                    </div>
                    <table className="details-table">
                      <thead>
                        <tr>
                          <th>Subject</th>
                          <th>Internal</th>
                          <th>External</th>
                          <th>Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {submittedMarks.map(mark => (
                          <tr key={mark.id}>
                            <td>{mark.subjectName}</td>
                            <td>{mark.internalMarks}</td>
                            <td>{mark.externalMarks}</td>
                            <td><strong>{mark.marks}</strong></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {!selectedClassFilter && !selectedStudent && (
              <div className="empty-state-info">
                <p>Please select a class from Step 1 to begin uploading marks.</p>
              </div>
            )}
          </div>
        ) : (
          <div className="student-details-list">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3>Student Registry Details</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <button
                  className="btn-refresh"
                  onClick={() => loadStudentsData()}
                  disabled={loading}
                  style={{ fontSize: '0.85rem', padding: '5px 10px' }}
                >
                  {loading ? 'Refreshing...' : '↻ Refresh Data'}
                </button>
                {availableClasses.length > 0 && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <label>Filter:</label>
                    <select
                      className="form-control"
                      value={selectedClassFilter}
                      onChange={(e) => setSelectedClassFilter(e.target.value)}
                      style={{ width: 'auto' }}
                    >
                      <option value="">All Students</option>
                      {availableClasses.map(cls => (
                        <option key={cls} value={cls}>Class {cls}</option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            </div>

            <div className="table-container" style={{ overflowX: 'auto' }}>
              <table className="details-table">
                <thead>
                  <tr>
                    <th>Adm No</th>
                    <th>Roll No</th>
                    <th>Name</th>
                    <th>Class</th>
                    <th>Gender</th>
                    <th>DOB</th>
                    <th>Parent Name</th>
                    <th>Email/Phone</th>
                  </tr>
                </thead>
                <tbody>
                  {students
                    .filter(s => !selectedClassFilter || isMatch(s.studentClass, selectedClassFilter))
                    .map(student => (
                      <tr key={student.id}>
                        <td>{student.admissionNumber || 'N/A'}</td>
                        <td>{student.studentNumber || 'N/A'}</td>
                        <td><strong>{student.name}</strong></td>
                        <td>Class {student.studentClass}</td>
                        <td>{student.gender || 'N/A'}</td>
                        <td>{student.dob || 'N/A'}</td>
                        <td>{student.parentName || 'N/A'}</td>
                        <td style={{ fontSize: '0.85rem' }}>
                          {student.email}<br />
                          <span style={{ color: 'var(--muted)' }}>{student.phone || 'N/A'}</span>
                        </td>
                      </tr>
                    ))}
                  {students.filter(s => !selectedClassFilter || isMatch(s.studentClass, selectedClassFilter)).length === 0 && (
                    <tr>
                      <td colSpan="8" style={{ textAlign: 'center', padding: '2rem', color: 'var(--muted)' }}>
                        {loading ? 'Loading data...' : 'No students found matching your selection.'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
