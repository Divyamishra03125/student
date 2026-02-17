import { useState } from 'react';
import StudentRegistry from './components/StudentRegistry';
import TeacherPortal from './components/TeacherPortal';
import Results from './components/Results';

function App() {
  const [currentPage, setCurrentPage] = useState('student'); // 'student', 'teacher', 'results'
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'student':
        return <StudentRegistry />;
      case 'teacher':
        return <TeacherPortal />;
      case 'results':
        return <Results />;
      default:
        return <StudentRegistry />;
    }
  };

  return (
    <div>
      <header>
        <div className="logo">
          <div className="title">Student Management System</div>
        </div>
        <nav>
          <button
            className={`nav-btn ${currentPage === 'student' ? 'active' : ''}`}
            onClick={() => setCurrentPage('student')}
          >
            Student Registration
          </button>
          <button
            className={`nav-btn ${currentPage === 'teacher' ? 'active' : ''}`}
            onClick={() => setCurrentPage('teacher')}
          >
            Teacher Portal
          </button>
          <button
            className={`nav-btn ${currentPage === 'results' ? 'active' : ''}`}
            onClick={() => setCurrentPage('results')}
          >
            Results
          </button>
          <button
            onClick={toggleTheme}
            style={{
              background: 'none',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              fontSize: '1.5rem',
              marginLeft: 'auto',
            }}
            title="Toggle theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </nav>
      </header>

      <main>
        {renderPage()}
      </main>

      <footer>
        &copy; {new Date().getFullYear()} Student Management System — All rights reserved
      </footer>
    </div>
  );
}

export default App;
