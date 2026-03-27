import { useState } from 'react';
import StudentPortal from './components/StudentPortal';
import TeacherPortal from './components/TeacherPortal';
import AdminPortal from './components/AdminPortal';
import Home from './components/Home';
import ForgotPassword from './components/ForgotPassword';

function App() {
  const [currentPage, setCurrentPage] = useState('home'); // 'home', 'student', 'teacher', 'results'
  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'student':
        return <StudentPortal />;
      case 'teacher':
        return <TeacherPortal onNavigate={setCurrentPage} />;
      case 'admin':
        return <AdminPortal onNavigate={setCurrentPage} />;
      case 'forgot-password':
        return <ForgotPassword onBack={() => setCurrentPage('home')} />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div>
      <header>
        <div className="logo" onClick={() => setCurrentPage('home')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <img
            src="https://digitallearning.eletsonline.com/wp-content/uploads/2020/07/Kendriya-Vidyalaya-Sangathan.jpg"
            alt="KVS Logo"
            style={{ height: '50px', width: 'auto', borderRadius: '50%' }}
          />
          <div className="title">Kendriya Vidyalaya Kanpur Cantt</div>
        </div>
        <nav>
          <button
            className={`nav-btn ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => setCurrentPage('home')}
          >
            Home
          </button>
          <button
            className={`nav-btn ${currentPage === 'student' ? 'active' : ''}`}
            onClick={() => setCurrentPage('student')}
          >
            Student Portal
          </button>
          <button
            className={`nav-btn ${currentPage === 'teacher' ? 'active' : ''}`}
            onClick={() => setCurrentPage('teacher')}
          >
            Teacher Portal
          </button>
          <button
            className={`nav-btn ${currentPage === 'admin' ? 'active' : ''}`}
            onClick={() => setCurrentPage('admin')}
          >
            Admin Login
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
        <br />
        <small style={{ marginTop: '0.5rem', display: 'block', color: 'var(--muted)' }}>
          Contact: school@kv.com | <a href="#" style={{ color: 'var(--muted)' }}>Privacy Policy</a>
        </small>
      </footer>
    </div>
  );
}

export default App;
