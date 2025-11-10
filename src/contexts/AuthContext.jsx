import React, { createContext, useState, useContext, useEffect } from 'react';
import { authenticate, createUser, ensureDemoUser } from '../utils/db';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // seed demo user so login can work out of the box
    try { ensureDemoUser(); } catch {}
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    try {
      const userData = authenticate({ email, password });
      setUser({ id: userData.id, name: userData.name, email: userData.email });
      localStorage.setItem('user', JSON.stringify({ id: userData.id, name: userData.name, email: userData.email }));
      return Promise.resolve(userData);
    } catch (e) {
      return Promise.reject(e);
    }
  };

  const signup = (name, email, password) => {
    try {
      const userData = createUser({ name, email, password });
      setUser({ id: userData.id, name: userData.name, email: userData.email });
      localStorage.setItem('user', JSON.stringify({ id: userData.id, name: userData.name, email: userData.email }));
      return Promise.resolve(userData);
    } catch (e) {
      return Promise.reject(e);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const value = {
    user,
    login,
    signup,
    logout,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
