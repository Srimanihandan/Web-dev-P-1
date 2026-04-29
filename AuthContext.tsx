import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, dbService } from '../services/db';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, password: string, phone?: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateUser: (updatedUser: User) => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const storedToken = localStorage.getItem('farmfresh_token');
    const storedUserId = localStorage.getItem('farmfresh_user_id');

    if (storedToken && storedUserId) {
      const dbUser = dbService.getUserById(storedUserId);
      if (dbUser) {
        setUser(dbUser);
        setToken(storedToken);
      } else {
        localStorage.removeItem('farmfresh_token');
        localStorage.removeItem('farmfresh_user_id');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const result = dbService.login(email, password);
    if (result.user && result.token) {
      setUser(result.user);
      setToken(result.token);
      localStorage.setItem('farmfresh_token', result.token);
      localStorage.setItem('farmfresh_user_id', result.user.id);
      setIsLoading(false);
      return { success: true };
    } else {
      setIsLoading(false);
      return { success: false, error: result.error };
    }
  };

  const register = async (name: string, email: string, password: string, phone?: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));

    const result = dbService.register(name, email, password, phone);
    if (result.user) {
      // Auto login after registration
      const loginResult = dbService.login(email, password);
      if (loginResult.user && loginResult.token) {
        setUser(loginResult.user);
        setToken(loginResult.token);
        localStorage.setItem('farmfresh_token', loginResult.token);
        localStorage.setItem('farmfresh_user_id', loginResult.user.id);
      }
      setIsLoading(false);
      return { success: true };
    } else {
      setIsLoading(false);
      return { success: false, error: result.error };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('farmfresh_token');
    localStorage.removeItem('farmfresh_user_id');
  };

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
    dbService.saveUser(updatedUser);
  };

  const isAuthenticated = !!user;
  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        isAdmin,
        login,
        register,
        logout,
        updateUser,
        isLoading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
