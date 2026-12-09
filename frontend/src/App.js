import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import PageSender from './components/PageSender';
import ActivePages from './components/ActivatePages';
import StaffList from './components/StaffList';
import './app.css';

// Set up axios defaults
axios.defaults.baseURL = 'http://localhost:8000/api';
axios.interceptors.request.use(config => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('access_token');
        if (token) {
          // Verify token with backend
          await axios.get('/auth/token/verify/');
          setIsAuthenticated(true);
          // Fetch user data
          const userResponse = await axios.get('/auth/user/');
          setUser(userResponse.data);
        }
      } catch (error) {
        console.error('Authentication check failed:', error);
        localStorage.removeItem('access_token');
        setIsAuthenticated(false);
      }
    };
    checkAuth();
  }, []);

  const handleLogin = async (credentials) => {
    try {
      const response = await axios.post('/auth/token/', credentials);
      localStorage.setItem('access_token', response.data.access);
      localStorage.setItem('refresh_token', response.data.refresh);
      setIsAuthenticated(true);
      
      // Fetch user data
      const userResponse = await axios.get('/auth/user/');
      setUser(userResponse.data);
      return true;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/login" element={
            isAuthenticated ? <Navigate to="/" /> : <Login onLogin={handleLogin} />
          } />
          <Route path="/" element={
            isAuthenticated ? (
              <Dashboard user={user} onLogout={handleLogout}>
                <PageSender user={user} />
                <ActivePages user={user} />
              </Dashboard>
            ) : <Navigate to="/login" />
          } />
          <Route path="/staff" element={
            isAuthenticated ? (
              <Dashboard user={user} onLogout={handleLogout}>
                <StaffList />
              </Dashboard>
            ) : <Navigate to="/login" />
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;