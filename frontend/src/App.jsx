import React from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import TenantSetupPage from './pages/TenantSetupPage';
import { setAuthToken } from './api';

function PrivateRoute({ children }) {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" replace />;
}

function App() {
  const navigate = useNavigate();

  function handleLogout() {
    setAuthToken(null);
    navigate('/login');
  }

  return (
    <>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/tenant-setup"
          element={
            <PrivateRoute>
              <TenantSetupPage onLogout={handleLogout} />
            </PrivateRoute>
          }
        />
        <Route
          path="/"
          element={
            <PrivateRoute>
              <DashboardPage onLogout={handleLogout} />
            </PrivateRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;
