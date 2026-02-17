// src/services/api.js
const API_BASE_URL = 'http://localhost:8081/api';

export const authService = {
  register: (username, email, password, confirmPassword, role) => {
    return fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password, confirmPassword, role })
    }).then(res => res.json());
  },

  login: (username, password) => {
    return fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    }).then(res => res.json());
  },

  validateToken: (token) => {
    return fetch(`${API_BASE_URL}/auth/validate`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(res => res.json());
  }
};

export const studentService = {
  getAllStudents: () => {
    return fetch(`${API_BASE_URL}/student`, { method: 'GET' }).then(res => res.json());
  },

  getStudentById: (id) => {
    return fetch(`${API_BASE_URL}/student/${id}`, { method: 'GET' }).then(res => res.json());
  },

  createStudent: (student, token) => {
    return fetch(`${API_BASE_URL}/student`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(student)
    }).then(res => res.json());
  },

  updateStudent: (id, student, token) => {
    return fetch(`${API_BASE_URL}/student/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(student)
    }).then(res => res.json());
  },

  deleteStudent: (id, token) => {
    return fetch(`${API_BASE_URL}/student/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(res => res.status === 204 ? { success: true } : res.json());
  }
};

export const subjectService = {
  getAllSubjects: () => {
    return fetch(`${API_BASE_URL}/subject`, { method: 'GET' })
      .then(res => res.status === 204 ? [] : res.json())
      .catch(() => []);
  },

  createSubject: (subject, token) => {
    return fetch(`${API_BASE_URL}/subject`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(subject)
    }).then(res => res.json());
  }
};

export const marksService = {
  uploadMarks: (studentId, subjectId, marks, token) => {
    return fetch(`${API_BASE_URL}/marks/upload`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ studentId, subjectId, marks })
    }).then(res => res.json());
  },

  getMarksByStudent: (studentId) => {
    return fetch(`${API_BASE_URL}/marks/${studentId}`, { method: 'GET' })
      .then(res => res.status === 204 ? [] : res.json())
      .catch(() => []);
  }
};
