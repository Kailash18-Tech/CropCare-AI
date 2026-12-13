import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axiosConfig';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');

    if (token && savedUser) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        if (payload.exp * 1000 > Date.now()) {
          const parsedUser = JSON.parse(savedUser);
          setUser(parsedUser);
          // Re-fetch to ensure fresh data like district
          api.get(`/users/${parsedUser.userId || parsedUser.id}`, {
            headers: { Authorization: `Bearer ${token}` }
          }).then(res => {
            const freshUser = { ...parsedUser, ...res.data };
            localStorage.setItem('user', JSON.stringify(freshUser));
            setUser(freshUser);
          }).catch(e => console.warn("Failed to refresh user on load", e));
        } else {
          logout();
        }
      } catch (e) {
        logout();
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, userId, ...rest } = response.data;

      localStorage.setItem('token', token);

      // Fetch full user profile to get district, fullName, etc.
      let fullProfile = {};
      try {
        const profileRes = await api.get(`/users/${userId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fullProfile = profileRes.data;
      } catch (err) {
        console.warn("Could not fetch full user profile", err);
      }

      const userData = { id: userId, userId: userId, ...rest, ...fullProfile };

      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      return userData;
    } catch (error) {
      throw error.response?.data?.message || 'Login failed';
    }
  };

  const register = async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Registration failed';
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    window.location.href = '/login';
  };

  const updateUser = (updatedFields) => {
    setUser(prev => {
      const newUser = { ...prev, ...updatedFields };
      localStorage.setItem('user', JSON.stringify(newUser));
      return newUser;
    });
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
