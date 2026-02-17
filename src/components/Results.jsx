// src/components/Results.jsx
import { useState, useEffect } from 'react';
import { studentService, marksService } from '../services/api';

export default function Results() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [studentMarks, setStudentMarks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Load all students on component mount
  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await studentService.getAllStudents();
      setStudents(Array.isArray(data) ? data : []);
    } catch (err) {
      setError('Failed to load students');
      setStudents([]);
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

  const handleBackToList = () => {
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

  if (loading && students.length === 0) {
    return <div className="results-container"><p className="loading">Loading...</p></div>;
  }

  // Detail view for selected student
  if (selectedStudent) {
    return (
      <div className="results-container">
        <div className="results-header">
          <button className="btn btn-secondary" onClick={handleBackToList}>
            ← Back to Students List
          </button>
          <h2>Results for {selectedStudent.name}</h2>
        </div>

        <div className="student-details-card">
          <div className="detail-row">
            <strong>Student ID:</strong> {selectedStudent.id}
          </div>
          <div className="detail-row">
            <strong>Email:</strong> {selectedStudent.email}
          </div>
          <div className="detail-row">
            <strong>Phone:</strong> {selectedStudent.phone || 'N/A'}
          </div>
          <div className="detail-row">
            <strong>Address:</strong> {selectedStudent.address || 'N/A'}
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
                    <th>Marks Obtained</th>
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
                    
                    return (
                      <tr key={mark.id}>
                        <td>{mark.subjectName || 'Unknown'}</td>
                        <td>{mark.subjectCode || 'N/A'}</td>
                        <td>{marks}/100</td>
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
              </div>
            </div>
          </>
        ) : (
          <div className="no-marks-message">
            <p>No marks available for this student yet.</p>
          </div>
        )}
      </div>
    );
  }

  // List view of all students
  return (
    <div className="results-container">
      <div className="results-header">
        <h2>Student Results</h2>
        <p>Select a student to view their detailed results</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      {students.length > 0 ? (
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
                <p><strong>Email:</strong> {student.email}</p>
                <p><strong>Phone:</strong> {student.phone || 'N/A'}</p>
              </div>
              <div className="student-card-footer">
                <button className="btn btn-link">View Results →</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-students-message">
          <p>No students registered yet.</p>
        </div>
      )}
    </div>
  );
}
