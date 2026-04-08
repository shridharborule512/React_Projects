import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (username, password) => {
    // Simulate API call with username/password validation
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Demo users database
        const users = {
          'admin': { id: 1, name: 'Admin User', username: 'admin', password: 'password123', role: 'admin' },
          'john_doe': { id: 2, name: 'John Doe', username: 'john_doe', password: 'john123', role: 'user' },
          'jane_smith': { id: 3, name: 'Jane Smith', username: 'jane_smith', password: 'jane123', role: 'user' }
        };

        const userData = users[username];
        
        if (userData && userData.password === password) {
          const { password: _, ...userWithoutPassword } = userData;
          const authenticatedUser = {
            ...userWithoutPassword,
            token: `fake-jwt-token-${Date.now()}`
          };
          setUser(authenticatedUser);
          localStorage.setItem('user', JSON.stringify(authenticatedUser));
          resolve(authenticatedUser);
        } else {
          reject(new Error('Invalid username or password'));
        }
      }, 1000);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const value = {
    user,
    login,
    logout,
    loading,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};