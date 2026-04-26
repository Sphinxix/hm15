import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import NewsDetailsPage from './pages/NewsDetailsPage';
import NewsFormPage from './pages/NewsFormPage';
import Header from './components/Header';
import AuthModal from './components/AuthModal';
import { getCurrentUser } from './api/auth';

export default function App() {
  const [authMode, setAuthMode] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      return;
    }

    getCurrentUser(token)
      .then(setUser)
      .catch(() => {
        localStorage.removeItem('token');
      });
  }, []);

  function handleAuthSuccess() {
    const token = localStorage.getItem('token');

    if (!token) {
      return;
    }

    getCurrentUser(token).then(setUser).catch(() => {
      localStorage.removeItem('token');
      setUser(null);
    });
  }

  function handleLogout() {
    localStorage.removeItem('token');
    setUser(null);
  }

  return (
    <BrowserRouter>
      <div className="container">
        <Header
          user={user}
          onOpenRegister={() => setAuthMode('register')}
          onOpenLogin={() => setAuthMode('login')}
          onLogout={handleLogout}
        />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/news/:id" element={<NewsDetailsPage />} />
          <Route path="/new" element={<NewsFormPage />} />
          <Route path="/edit/:id" element={<NewsFormPage />} />
        </Routes>

        <AuthModal
          mode={authMode}
          isOpen={authMode !== null}
          onClose={() => setAuthMode(null)}
          onSuccess={handleAuthSuccess}
        />
      </div>
    </BrowserRouter>
  );
}
