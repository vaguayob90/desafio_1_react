import { createContext, useEffect, useMemo, useState } from 'react';

export const UserContext = createContext();

const API_URL = 'http://localhost:5000/api';

export const UserProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [email, setEmail] = useState(() => localStorage.getItem('email') || '');

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }, [token]);

  useEffect(() => {
    if (email) {
      localStorage.setItem('email', email);
    } else {
      localStorage.removeItem('email');
    }
  }, [email]);

  const login = async (userEmail, password) => {
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: userEmail, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        return { ok: false, error: data?.error || 'Error al iniciar sesion.' };
      }

      setToken(data.token);
      setEmail(data.email);
      return { ok: true };
    } catch (error) {
      return { ok: false, error: 'Error de red al iniciar sesion.' };
    }
  };

  const register = async (userEmail, password) => {
    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: userEmail, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        return { ok: false, error: data?.error || 'Error al registrar.' };
      }

      setToken(data.token);
      setEmail(data.email);
      return { ok: true };
    } catch (error) {
      return { ok: false, error: 'Error de red al registrar.' };
    }
  };

  const logout = () => {
    setToken(null);
    setEmail('');
  };

  const getProfile = async () => {
    if (!token) {
      return { ok: false, error: 'No hay token.' };
    }

    try {
      const res = await fetch(`${API_URL}/auth/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          logout();
        }
        return { ok: false, error: data?.error || 'Error al obtener perfil.' };
      }

      setEmail(data.email);
      return { ok: true, data };
    } catch (error) {
      return { ok: false, error: 'Error de red al obtener perfil.' };
    }
  };

  const contextValue = useMemo(
    () => ({ token, email, login, register, logout, getProfile }),
    [token, email]
  );

  return (
    <UserContext.Provider value={contextValue}>{children}</UserContext.Provider>
  );
};
