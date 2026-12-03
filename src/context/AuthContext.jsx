import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  getCurrentUser,
  initStorage,
  loginUser as storageLogin,
  logoutUser as storageLogout,
  registerUser as storageRegister,
  updateUserProfile as storageUpdateProfile,
} from '../utils/storage';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initStorage();
    const currentUser = getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const loggedUser = storageLogin(email, password);
    setUser(loggedUser);
    return loggedUser;
  };

  const register = (data) => {
    const newUser = storageRegister(data);
    setUser(newUser);
    return newUser;
  };

  const logout = () => {
    storageLogout();
    setUser(null);
  };

  const updateProfile = (updates) => {
    if (!user) return;
    const updated = storageUpdateProfile(user.id, updates);
    if (updated) {
      setUser(updated);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
