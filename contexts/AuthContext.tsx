import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authAPI, getStoredToken, userAPI } from '../services/api';
import { User, Student, LoginRequest, SignupRequest, StudentSignupRequest } from '../constants/api';

interface AuthContextType {
  user: User | Student | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (credentials: LoginRequest, isStudent?: boolean) => Promise<void>;
  signup: (userData: SignupRequest, isStudent?: boolean) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
  error: string | null;
  refreshUserProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | Student | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isAuthenticated = !!user;

  // Check for existing token on app start
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const token = await getStoredToken();
        if (token) {
          // Try to refresh token to get user data
          try {
            const response = await authAPI.refreshToken();
            let userData = response.data?.user || response.data?.student;
            if (userData && userData._id) {
              // Fetch latest user profile from backend
              try {
                const profileRes = await userAPI.getUserProfile(userData._id);
                if (profileRes.data && Array.isArray(profileRes.data) && profileRes.data.length > 0) {
                  userData = profileRes.data[0];
                }
              } catch (e) {
                // fallback to token userData
              }
              // console.log('AuthContext: setUser after refresh', userData);
              setUser(userData);
            } else {
              setUser(null);
            }
          } catch (error) {
            // Token is invalid, just clear user and token
            setUser(null);
            await authAPI.logout();
          }
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error('Error checking auth status:', error);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  const login = async (credentials: LoginRequest, isStudent: boolean = false) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = isStudent 
        ? await authAPI.studentLogin(credentials)
        : await authAPI.login(credentials);

      let userData = response.data?.user || response.data?.student;
      if (userData && userData._id) {
        // Fetch latest user profile from backend
        try {
          const profileRes = await userAPI.getUserProfile(userData._id);
          if (profileRes.data && Array.isArray(profileRes.data) && profileRes.data.length > 0) {
            userData = profileRes.data[0];
          }
        } catch (e) {}
        // console.log('AuthContext: setUser after login', userData);
        setUser(userData);
      }
    } catch (error: any) {
      setError(error.message || 'Login failed');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (userData: SignupRequest, isStudent: boolean = false) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = isStudent 
        ? await authAPI.studentSignup(userData as StudentSignupRequest)
        : await authAPI.signup(userData);

      let newUser = response.data?.user || response.data?.student;
      if (newUser && newUser._id) {
        // Fetch latest user profile from backend
        try {
          const profileRes = await userAPI.getUserProfile(newUser._id);
          if (profileRes.data && Array.isArray(profileRes.data) && profileRes.data.length > 0) {
            newUser = profileRes.data[0];
          }
        } catch (e) {}
        setUser(newUser);
      }
    } catch (error: any) {
      setError(error.message || 'Signup failed');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      setIsLoading(true);
      await authAPI.logout();
      setUser(null);
    } catch (error: any) {
      console.error('Logout error:', error);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  // Refresh user profile from backend
  const refreshUserProfile = async () => {
    if (user && user._id) {
      try {
        const profileRes = await userAPI.getUserProfile(user._id);
        if (profileRes.data && Array.isArray(profileRes.data) && profileRes.data.length > 0) {
          setUser(profileRes.data[0]);
        }
      } catch (e) {
        // ignore
      }
    }
  };

  const clearError = () => {
    setError(null);
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated,
    login,
    signup,
    logout,
    clearError,
    error,
    refreshUserProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 