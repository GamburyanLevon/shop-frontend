import React, { createContext, useContext, useState, useEffect } from 'react';
import * as api from './api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = localStorage.getItem('token');
    const u = localStorage.getItem('user');
    if (t) {
      setToken(t);
      api.setAuthToken(t);
    }
    if (u) {
      try { setUser(JSON.parse(u)); } catch { setUser(null); }
    }
    setLoading(false);
  }, []);

  async function login(email, password) {
    const res = await api.login(email, password);
    if (res?.token) {
      setToken(res.token);
      setUser(res.user || null);
      localStorage.setItem('token', res.token);
      localStorage.setItem('user', JSON.stringify(res.user || null));
      api.setAuthToken(res.token);
      return { ok: true };
    }
    return { ok: false, error: res?.error || 'Login failed' };
  }

  function logout() {
    setToken(null);
    setUser(null);
    api.setAuthToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}