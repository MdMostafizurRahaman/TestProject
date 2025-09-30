'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import { authAPI } from '@/lib/api';
import toast from 'react-hot-toast';

const AuthContext = createContext({});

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
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Initialize auth state
  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = Cookies.get('token');
        const userData = Cookies.get('user');

        if (token && userData) {
          const parsedUser = JSON.parse(userData);
          setUser(parsedUser);
          setIsAuthenticated(true);

          // Verify token is still valid
          const response = await authAPI.getCurrentUser();
          if (response.success) {
            setUser(response.data);
            Cookies.set('user', JSON.stringify(response.data), { expires: 30 });
          } else {
            // Token is invalid
            logout();
          }
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        logout();
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  // Login function
  const login = async (credentials) => {
    try {
      setLoading(true);
      const response = await authAPI.login(credentials);
      
      if (response.success) {
        setUser(response.data.user);
        setIsAuthenticated(true);
        toast.success('Welcome back! Login successful.');
        return { success: true };
      } else {
        toast.error(response.error);
        return { success: false, error: response.error };
      }
    } catch (error) {
      toast.error('Login failed. Please try again.');
      return { success: false, error: 'Login failed' };
    } finally {
      setLoading(false);
    }
  };

  // Register function
  const register = async (userData) => {
    try {
      setLoading(true);
      const response = await authAPI.register(userData);
      
      if (response.success) {
        // Auto-login after successful registration
        const loginResponse = await authAPI.login({
          email: userData.email,
          password: userData.password
        });
        
        if (loginResponse.success) {
          setUser(loginResponse.data.user);
          setIsAuthenticated(true);
          toast.success('Account created successfully! Welcome to CPS Academy.');
          return { success: true };
        }
      } else {
        toast.error(response.error);
        return { success: false, error: response.error };
      }
    } catch (error) {
      toast.error('Registration failed. Please try again.');
      return { success: false, error: 'Registration failed' };
    } finally {
      setLoading(false);
    }
  };

  // Logout function
  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    authAPI.logout();
    toast.success('You have been logged out successfully.');
  };

  // Update user function
  const updateUser = (userData) => {
    setUser(userData);
    Cookies.set('user', JSON.stringify(userData), { expires: 30 });
  };

  // Check if user has specific role
  const hasRole = (roleName) => {
    if (!user || !user.role) return false;
    return user.role.name === roleName || user.role.type === roleName;
  };

  // Check if user can access content
  const canAccess = (requiredRoles = []) => {
    if (!isAuthenticated) return false;
    if (requiredRoles.length === 0) return true;
    
    return requiredRoles.some(role => hasRole(role));
  };

  // Get user role
  const getUserRole = () => {
    if (!user || !user.role) return 'guest';
    return user.role.name || user.role.type || 'authenticated';
  };

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    register,
    logout,
    updateUser,
    hasRole,
    canAccess,
    getUserRole
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};