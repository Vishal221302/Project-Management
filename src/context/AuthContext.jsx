import React, { createContext, useEffect, useState } from "react";
import mockAuthService from "../services/authService";
import { toast } from "react-hot-toast";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [authUser, setAuthUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Auto-login
  useEffect(() => {
    const savedUser = mockAuthService.getCurrentUser();
    if (savedUser) setAuthUser(savedUser);
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const user = await mockAuthService.login(email, password);
      setAuthUser(user);
      toast.success("Login Success!");
      return { success: true };
    } catch (err) {
      toast.error(err.message);
      return { success: false };
    }
  };

  const signup = async (data) => {
    try {
      await mockAuthService.signup(data);
      toast.success("Account created!");
      return { success: true };
    } catch (err) {
      toast.error(err.message);
      return { success: false };
    }
  };

  const logout = () => {
    mockAuthService.logout();
    setAuthUser(null);
  };

  return (
    <AuthContext.Provider value={{ user: authUser, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
