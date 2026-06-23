import { createContext, useContext, useState, useEffect } from 'react';
import { adminLogin as loginApi, getAdminProfile } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('technovista_token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyToken = async () => {
      if (token) {
        try {
          const { data } = await getAdminProfile();
          setAdmin(data);
        } catch {
          logout();
        }
      }
      setLoading(false);
    };
    verifyToken();
  }, [token]);

  const login = async (email, password) => {
    const { data } = await loginApi({ email, password });
    localStorage.setItem('technovista_token', data.token);
    localStorage.setItem('technovista_admin', JSON.stringify(data.admin));
    setToken(data.token);
    setAdmin(data.admin);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('technovista_token');
    localStorage.removeItem('technovista_admin');
    setToken(null);
    setAdmin(null);
  };

  const isAuthenticated = !!token && !!admin;

  return (
    <AuthContext.Provider
      value={{ admin, token, loading, login, logout, isAuthenticated }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
