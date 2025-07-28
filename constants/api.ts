// API Configuration
export const API_BASE_URL = 'https://coachingbackend.vercel.app/api/v1'; // Always use production
// export const API_BASE_URL = 'http://172.25.223.183:3000/api/v1';
// Authentication endpoints
export const AUTH_ENDPOINTS = {
  SIGNUP: '/auth/signup',
  STUDENT_SIGNUP: '/auth/studentSignup',
  LOGIN: '/auth/login',
  STUDENT_LOGIN: '/auth/studentLogin',
  LOGOUT: '/auth/logout',
  REFRESH_TOKEN: '/auth/refresh-token',
  SEND_OTP: '/auth/sendOtp',
  VERIFY_OTP: '/auth/verifyOtp',
  UPDATE_PASSWORD: '/auth/updatePassword',
  UPDATE_USER_DETAILS: '/auth/updateUserDetails',
  UPDATE_STUDENT_DETAILS: '/auth/updateStudentDetails',
  GET_USERS: '/auth/getUsers',
  GET_STUDENTS: '/auth/getStudents',
};

export const USER_ENDPOINTS = {
  GET_PROFILE: '/auth/getUsers', 
  UPDATE_PROFILE: '/auth/updateUserDetails', 
};

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  statusCode?: number;
}

// Authentication types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phoneNumber: number;
  gender: string;
}

export interface StudentSignupRequest extends SignupRequest {
  // studentId is auto-generated on backend
}

export interface AuthResponse {
  token: string;
  user?: any;
  student?: any;
}

export interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: number;
  gender: string;
  role: string;
  isActive: boolean;
  createdAt: string;
  avatarUrl?: string;
  photo?: String;
}

export interface Student {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: number;
  gender: string;
  role: string;
  studentId: string;
  isActive: boolean;
  createdAt: string;
  avatarUrl?: string;
  photo?: String;
} 

export const TEST_SERIES_ENDPOINTS = {
  GET_ALL: '/testSeries/getHomeTestSeries',
  GET_DETAIL: '/testSeries/getTestSeries',
}; 