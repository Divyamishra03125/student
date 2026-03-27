// src/services/api.js
const API_BASE_URL = 'http://localhost:8082/api';

export const authService = {
  register: (username, email, password, confirmPassword, role, subjectCode, classTeacherOf, assignedClasses) => {
    return fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password, confirmPassword, role, subjectCode, classTeacherOf, assignedClasses })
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
  },

  checkTeachersExist: () => {
    return fetch(`${API_BASE_URL}/auth/teachers/exists`, { method: 'GET' })
      .then(res => res.json());
  },

  getAllUsers: () => {
    return fetch(`${API_BASE_URL}/auth/users`, { method: 'GET' })
      .then(res => res.status === 204 ? [] : res.json());
  },
  resetPassword: (username, email, newPassword) => {
    return fetch(`${API_BASE_URL}/auth/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, newPassword })
    }).then(async res => {
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || 'Failed to reset password');
      }
      return res.text();
    });
  }
};

export const studentService = {
  getAllStudents: () => {
    return fetch(`${API_BASE_URL}/student`, { method: 'GET' }).then(res => res.json());
  },

  getStudentById: (id) => {
    return fetch(`${API_BASE_URL}/student/${id}`, { method: 'GET' }).then(res => res.json());
  },

  getStudentsByClass: (studentClass) => {
    return fetch(`${API_BASE_URL}/student/class/${studentClass}`, { method: 'GET' }).then(res => res.json());
  },

  getStudentsByClasses: (classes) => {
    const params = classes.map(c => `classes=${c}`).join('&');
    return fetch(`${API_BASE_URL}/student/classes?${params}`, { method: 'GET' }).then(res => res.json());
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
  },

  searchStudents: (query) => {
    return fetch(`${API_BASE_URL}/student/search?query=${query}`, { method: 'GET' })
      .then(res => res.json());
  },

  checkResult: (name, rollNo) => {
    return fetch(`${API_BASE_URL}/student/check-result`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, rollNo })
    }).then(async res => {
      let data;
      try {
        const text = await res.text();
        data = text ? JSON.parse(text) : {};
      } catch (e) {
        data = {};
      }

      if (!res.ok) {
        throw new Error(data.message || `Server error: ${res.status}`);
      }
      return data;
    });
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
  uploadMarks: (studentId, subjectId, internalMarks, externalMarks, token) => {
    return fetch(`${API_BASE_URL}/marks/upload`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ studentId, subjectId, internalMarks, externalMarks })
    }).then(async res => {
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to upload marks');
      }
      return data;
    });
  },

  getMarksByStudent: (studentId) => {
    return fetch(`${API_BASE_URL}/marks/${studentId}`, { method: 'GET' })
      .then(res => res.status === 204 ? [] : res.json())
      .catch(() => []);
  }
};
