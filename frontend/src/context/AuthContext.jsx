// context/AuthContext.jsx
// Stores shared authentication state (logged-in student and JWT token) across the entire React app.

import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('campusgigs_token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLoggedInStudent = async () => {
      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const response = await api.get('/auth/me');
        setUser(response.data.user);
      } catch (error) {
        localStorage.removeItem('campusgigs_token');
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    loadLoggedInStudent();
  }, [token]);

  const register = async (formData) => {
    const response = await api.post('/auth/register', formData);
    const { token: newToken, user: newUser } = response.data;
    localStorage.setItem('campusgigs_token', newToken);
    setToken(newToken);
    setUser(newUser);
    return response.data;
  };

  const login = async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    const { token: newToken, user: loggedInUser } = response.data;
    localStorage.setItem('campusgigs_token', newToken);
    setToken(newToken);
    setUser(loggedInUser);
    return response.data;
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      // Clearing localStorage is sufficient to end the JWT session on the client
    }
    localStorage.removeItem('campusgigs_token');
    setToken(null);
    setUser(null);
  };

  // Updates user details in React state immediately after editing profile
  const updateUser = (updatedUser) => {
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, register, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
