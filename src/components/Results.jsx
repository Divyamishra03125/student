import { useState, useEffect } from 'react';
import { studentService, marksService } from '../services/api';

export default function Results({ student: preSelectedStudent }) {
  const [searchData, setSearchData] = useState({ name: '', rollNo: '' });
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(preSelectedStudent || null);
  const [studentMarks, setStudentMarks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    if (preSelectedStudent) {
      handleSelectStudent(preSelectedStudent);
    }
  }, [preSelectedStudent]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchData.name.trim() || !searchData.rollNo.trim()) return;

    setLoading(true);
    setError('');
    setStudents([]);
    setSelectedStudent(null);
    setHasSearched(true);

    try {
      const student = await studentService.checkResult(searchData.name, searchData.rollNo);
      if (student && student.id) {
        handleSelectStudent(student);
      } else {
        setError('No student found with these details.');
      }
    } catch (err) {
      setError(err.message || 'Failed to find student');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectStudent = async (student) => {
    setSelectedStudent(student);
    setLoading(true);
    setError('');

    try {
      const marks = await marksService.getMarksByStudent(student.id);
      setStudentMarks(Array.isArray(marks) ? marks : []);
    } catch (err) {
      setError('Failed to load marks for this student');
      setStudentMarks([]);
    } finally {
      setLoading(false);
    }
  };

  const handleBackToSearch = () => {
    setSelectedStudent(null);
    setStudentMarks([]);
  };

  const calculateTotal = () => {
    return studentMarks.reduce((sum, mark) => sum + (mark.marks || 0), 0);
  };

  const calculateAverage = () => {
    if (studentMarks.length === 0) return 0;
    return (calculateTotal() / studentMarks.length).toFixed(2);
  };

  // Detail view for selected student
  if (selectedStudent) {
    return (
      <div className="results-container">
        <div className="results-header">
          {!preSelectedStudent && (
            <button className="btn btn-secondary" onClick={handleBackToSearch}>
              ← Back to Search
            </button>
          )}
          <h2>Results for {selectedStudent.name}</h2>
        </div>

        <div className="student-details-card">
          <div className="detail-row">
            <strong>Name:</strong> {selectedStudent.name}
          </div>
          <div className="detail-row">
            <strong>Class:</strong> {selectedStudent.studentClass || 'N/A'}
          </div>
          <div className="detail-row">
            <strong>Student ID:</strong> {selectedStudent.id}
          </div>
          <div className="detail-row">
            <strong>Email:</strong> {selectedStudent.email}
          </div>
          <div className="detail-row">
            <strong>Phone:</strong> {selectedStudent.phone || 'N/A'}
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        {studentMarks.length > 0 ? (
          <>
            <div className="marks-table-container">
              <h3>Subject-wise Marks</h3>
              <table className="marks-table">
                <thead>
                  <tr>
                    <th>Subject Name</th>
                    <th>Subject Code</th>
                    <th>Internal (30)</th>
                    <th>External (70)</th>
                    <th>Total (100)</th>
                    <th>Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {studentMarks.map((mark) => {
                    const marks = mark.marks || 0;
                    let grade = 'F';
                    if (marks >= 90) grade = 'A+';
                    else if (marks >= 80) grade = 'A';
                    else if (marks >= 70) grade = 'B';
                    else if (marks >= 60) grade = 'C';
                    else if (marks >= 50) grade = 'D';
                    else if (marks >= 33) grade = 'E';
                    else grade = 'F';

                    return (
                      <tr key={mark.id}>
                        <td>{mark.subjectName || 'Unknown'}</td>
                        <td>{mark.subjectCode || 'N/A'}</td>
                        <td>{mark.internalMarks || 0}</td>
                        <td>{mark.externalMarks || 0}</td>
                        <td><strong>{marks}</strong></td>
                        <td className={`grade grade-${grade.replace('+', 'plus')}`}>{grade}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="summary-card">
              <h3>Summary</h3>
              <div className="summary-stats">
                <div className="stat">
                  <span className="stat-label">Total Subjects:</span>
                  <span className="stat-value">{studentMarks.length}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Total Marks:</span>
                  <span className="stat-value">{calculateTotal()}/{studentMarks.length * 100}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Average:</span>
                  <span className="stat-value">{calculateAverage()}%</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Result:</span>
                  <span className={`stat-value ${calculateAverage() >= 33 ? 'pass' : 'fail'}`}>
                    {calculateAverage() >= 33 ? 'PASS' : 'FAIL'}
                  </span>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="no-marks-message">
            <p>No marks have been uploaded for this student yet.</p>
          </div>
        )}
      </div>
    );
  }

  // Search View
  return (
    <div className="results-container">
      <div className="results-header">
        <h2>Check Results</h2>
        <p>Enter Student Name, Email, or ID to view results</p>
      </div>

      <div className="search-box-container">
        <form onSubmit={handleSearch} className="search-form" style={{ flexDirection: 'column' }}>
          <div style={{ display: 'flex', gap: '1rem', width: '100%' }}>
            <input
              type="text"
              value={searchData.name}
              onChange={(e) => setSearchData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Name"
              className="search-input"
              required
            />
            <input
              type="text"
              value={searchData.rollNo}
              onChange={(e) => setSearchData(prev => ({ ...prev, rollNo: e.target.value }))}
              placeholder="Roll No"
              className="search-input"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', marginTop: '1rem' }}>
            {loading ? 'Checking...' : 'Check Result'}
          </button>
        </form>
      </div>

      {error && <div className="error-message">{error}</div>}

      {!loading && hasSearched && students.length === 0 && (
        <div className="no-students-message">
          <p>No student found matching "{searchData.name}"</p>
        </div>
      )}

      {students.length > 0 && (
        <div className="students-grid">
          {students.map((student) => (
            <div
              key={student.id}
              className="student-card"
              onClick={() => handleSelectStudent(student)}
            >
              <div className="student-card-header">
                <h3>{student.name}</h3>
                <span className="student-id">ID: {student.id}</span>
              </div>
              <div className="student-card-body">
                <p><strong>Class:</strong> {student.studentClass || 'N/A'}</p>
                <p><strong>Email:</strong> {student.email}</p>
              </div>
              <div className="student-card-footer">
                <button className="btn btn-link">View Results →</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
