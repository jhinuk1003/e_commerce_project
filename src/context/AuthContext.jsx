import { createContext, useContext, useState, useEffect } from 'react';
import { getFromStorage, setToStorage, removeFromStorage } from '../utils/localStorage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getFromStorage('user'));
  const [isAuthenticated, setIsAuthenticated] = useState(() => !!getFromStorage('user'));

  useEffect(() => {
    const storedUser = getFromStorage('user');
    if (storedUser) {
      setUser(storedUser);
      setIsAuthenticated(true);
    }
  }, []);

  const login = (username) => {
    const userData = { username, loginTime: Date.now() };
    setToStorage('user', userData);
    setUser(userData);
    setIsAuthenticated(true);
  };

  const logout = () => {
    removeFromStorage('user');
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
