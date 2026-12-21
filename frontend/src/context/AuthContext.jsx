import { createContext, useCallback, useEffect, useState } from 'react';
import { authAPI } from '../services/api';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('surge_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem('surge_token') || null);
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('surge_token')));

  const logout = useCallback(() => {
    localStorage.removeItem('surge_token');
    localStorage.removeItem('surge_user');
    setToken(null);
    setUser(null);
  }, []);

  const refreshProfile = useCallback(async () => {
    const activeToken = localStorage.getItem('surge_token');
    if (!activeToken) {
      setLoading(false);
      return;
    }
    try {
      const res = await authAPI.getProfile();
      const profile = res.data?.data;
      if (profile) {
        localStorage.setItem('surge_user', JSON.stringify(profile));
        setUser(profile);
      }
    } catch {
      logout();
    } finally {
      setLoading(false);
    }
  }, [logout]);

  useEffect(() => {
    refreshProfile();
  }, [refreshProfile]);

  const login = async (credentials) => {
    const res = await authAPI.login(credentials);
    const { token: newToken, user: loggedUser } = res.data.data;
    localStorage.setItem('surge_token', newToken);
    localStorage.setItem('surge_user', JSON.stringify(loggedUser));
    setToken(newToken);
    setUser(loggedUser);
    return loggedUser;
  };

  const register = async (payload) => {
    const res = await authAPI.register(payload);
    const { token: newToken, user: createdUser } = res.data.data;
    localStorage.setItem('surge_token', newToken);
    localStorage.setItem('surge_user', JSON.stringify(createdUser));
    setToken(newToken);
    setUser(createdUser);
    return createdUser;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: Boolean(token && user),
        login,
        register,
        logout,
        refreshProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
