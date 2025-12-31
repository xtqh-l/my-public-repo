import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { useAuthStore } from './stores/authStore';
import { useThemeStore } from './stores/themeStore';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import SchedulePage from './pages/SchedulePage';
import LessonsPage from './pages/LessonsPage';
import StudentsPage from './pages/StudentsPage';
import SettingsPage from './pages/SettingsPage';
import MainLayout from './components/layout/MainLayout';

const App: React.FC = () => {
  const { isAuthenticated, isLoading, checkAuthStatus } = useAuthStore();
  const { theme } = useThemeStore();
  const navigate = useNavigate();

  React.useEffect(() => {
    checkAuthStatus();
  }, [checkAuthStatus]);

  React.useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, isLoading, navigate]);

  // Apply theme to document body
  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [theme]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
        <div className="loading-spinner"></div>
        <p className="ml-2 text-gray-600 dark:text-gray-300">Loading...</p>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" /> : <LoginPage />} />
      <Route path="/dashboard" element={isAuthenticated ? <MainLayout><DashboardPage /></MainLayout> : <Navigate to="/login" />} />
      <Route path="/schedule" element={isAuthenticated ? <MainLayout><SchedulePage /></MainLayout> : <Navigate to="/login" />} />
      <Route path="/lessons" element={isAuthenticated ? <MainLayout><LessonsPage /></MainLayout> : <Navigate to="/login" />} />
      <Route path="/students" element={isAuthenticated ? <MainLayout><StudentsPage /></MainLayout> : <Navigate to="/login" />} />
      <Route path="/settings" element={isAuthenticated ? <MainLayout><SettingsPage /></MainLayout> : <Navigate to="/login" />} />
      <Route path="/*" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
    </Routes>
  );
};

export default App;