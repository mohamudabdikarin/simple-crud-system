import { useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import api from './api/api';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [username, setUsername] = useState(localStorage.getItem('username') || '');
  const [students, setStudents] = useState([]);
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const isLoggedIn = useMemo(() => Boolean(token), [token]);

  const clearAlerts = () => {
    setMessage('');
    setError('');
  };

  const fetchStudents = async () => {
    if (!isLoggedIn) {
      return;
    }
    setLoadingStudents(true);
    try {
      const { data } = await api.get('/students');
      setStudents(data);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load students');
    } finally {
      setLoadingStudents(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [isLoggedIn]);

  const registerUser = async (payload) => {
    clearAlerts();
    try {
      await api.post('/auth/register', payload);
      setMessage('Registration successful. Please login.');
      return { ok: true };
    } catch (err) {
      setError(err?.response?.data?.message || 'Registration failed');
      return { ok: false };
    }
  };

  const loginUser = async (payload) => {
    clearAlerts();
    try {
      const { data } = await api.post('/auth/login', payload);
      localStorage.setItem('token', data.token);
      localStorage.setItem('username', data.username);
      setToken(data.token);
      setUsername(data.username);
      setMessage(`Welcome back ${data.username}`);
      return { ok: true };
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed');
      return { ok: false };
    }
  };

  const logoutUser = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    setToken('');
    setUsername('');
    setStudents([]);
    setMessage('');
    setError('');
  };

  const addStudent = async (payload) => {
    clearAlerts();
    try {
      await api.post('/students', payload);
      setMessage('Student added successfully');
      await fetchStudents();
      return { ok: true };
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to add student');
      return { ok: false };
    }
  };

  const updateStudent = async (studentId, payload) => {
    clearAlerts();
    try {
      await api.put(`/students/${studentId}`, payload);
      setMessage('Student updated successfully');
      await fetchStudents();
      return { ok: true };
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to update student');
      return { ok: false };
    }
  };

  const removeStudent = async (studentId) => {
    clearAlerts();
    try {
      await api.delete(`/students/${studentId}`);
      setMessage('Student removed successfully');
      await fetchStudents();
      return { ok: true };
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to delete student');
      return { ok: false };
    }
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            isLoggedIn ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <LoginPage
                loginUser={loginUser}
                message={message}
                error={error}
                clearAlerts={clearAlerts}
              />
            )
          }
        />
        <Route
          path="/register"
          element={
            isLoggedIn ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <RegisterPage
                registerUser={registerUser}
                message={message}
                error={error}
                clearAlerts={clearAlerts}
              />
            )
          }
        />
        <Route
          path="/dashboard"
          element={
            isLoggedIn ? (
              <DashboardPage
                username={username}
                students={students}
                loadingStudents={loadingStudents}
                message={message}
                error={error}
                fetchStudents={fetchStudents}
                addStudent={addStudent}
                updateStudent={updateStudent}
                removeStudent={removeStudent}
                logoutUser={logoutUser}
                clearAlerts={clearAlerts}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="*"
          element={<Navigate to={isLoggedIn ? '/dashboard' : '/login'} replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
