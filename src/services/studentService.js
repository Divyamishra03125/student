const API_BASE_URL = 'http://localhost:8081/api';

export const studentService = {
  /**
   * Fetch all students from the backend
   */
  getAllStudents: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/student`);
      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Failed to fetch students:', error);
      throw error;
    }
  },

  /**
   * Fetch a student by ID
   */
  getStudentById: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/student/${id}`);
      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Failed to fetch student:', error);
      throw error;
    }
  },

  /**
   * Create a new student
   */
  createStudent: async (studentData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/student`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(studentData),
      });
      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Failed to create student:', error);
      throw error;
    }
  },
  /**
   * Delete a student by ID
   */
  deleteStudent: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/student/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }
      return true;
    } catch (error) {
      console.error('Failed to delete student:', error);
      throw error;
    }
  },
  /**
   * Update existing student
   */
  updateStudent: async (id, studentData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/student/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(studentData),
      });
      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Failed to update student:', error);
      throw error;
    }
  },
};
