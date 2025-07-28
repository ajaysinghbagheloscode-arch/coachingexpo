import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL, AUTH_ENDPOINTS, ApiResponse, LoginRequest, SignupRequest, StudentSignupRequest, AuthResponse, USER_ENDPOINTS, TEST_SERIES_ENDPOINTS } from '../constants/api';

// Generic API request function
const apiRequest = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> => {
  try {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const defaultHeaders = {
      'Content-Type': 'application/json',
    };

    const token = await getStoredToken();
    if (token) {
      defaultHeaders['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }

    return data;
  } catch (error) {
    console.error('API Request Error:', error);
    throw error;
  }
};

// Token storage functions (using AsyncStorage)
const getStoredToken = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem('auth_token');
  } catch (error) {
    console.error('Error getting stored token:', error);
    return null;
  }
};

const setStoredToken = async (token: string): Promise<void> => {
  try {
    await AsyncStorage.setItem('auth_token', token);
  } catch (error) {
    console.error('Error setting stored token:', error);
  }
};

const removeStoredToken = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem('auth_token');
  } catch (error) {
    console.error('Error removing stored token:', error);
  }
};

// Authentication API functions
export const authAPI = {
  // User signup
  signup: async (userData: SignupRequest): Promise<ApiResponse<AuthResponse>> => {
    const response = await apiRequest<AuthResponse>(AUTH_ENDPOINTS.SIGNUP, {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    
    if (response.data?.token) {
      await setStoredToken(response.data.token);
    }
    
    return response;
  },

  // Student signup
  studentSignup: async (studentData: StudentSignupRequest): Promise<ApiResponse<AuthResponse>> => {
    const response = await apiRequest<AuthResponse>(AUTH_ENDPOINTS.STUDENT_SIGNUP, {
      method: 'POST',
      body: JSON.stringify(studentData),
    });
    
    if (response.data?.token) {
      await setStoredToken(response.data.token);
    }
    
    return response;
  },

  // User login
  login: async (credentials: LoginRequest): Promise<ApiResponse<AuthResponse>> => {
    const response = await apiRequest<AuthResponse>(AUTH_ENDPOINTS.LOGIN, {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    
    if (response.data?.token) {
      await setStoredToken(response.data.token);
    }
    
    return response;
  },

  // Student login
  studentLogin: async (credentials: LoginRequest): Promise<ApiResponse<AuthResponse>> => {
    const response = await apiRequest<AuthResponse>(AUTH_ENDPOINTS.STUDENT_LOGIN, {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    
    if (response.data?.token) {
      await setStoredToken(response.data.token);
    }
    
    return response;
  },

  // Logout
  logout: async (): Promise<ApiResponse> => {
    const response = await apiRequest(AUTH_ENDPOINTS.LOGOUT, {
      method: 'GET',
    });
    
    await removeStoredToken();
    return response;
  },

  // Refresh token
  refreshToken: async (): Promise<ApiResponse<AuthResponse>> => {
    const response = await apiRequest<AuthResponse>(AUTH_ENDPOINTS.REFRESH_TOKEN, {
      method: 'GET',
    });
    
    if (response.data?.token) {
      await setStoredToken(response.data.token);
    }
    
    return response;
  },

  // Send OTP
  sendOtp: async (email: string): Promise<ApiResponse> => {
    return await apiRequest(AUTH_ENDPOINTS.SEND_OTP, {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  },

  // Verify OTP
  verifyOtp: async (email: string, otp: number): Promise<ApiResponse> => {
    return await apiRequest(AUTH_ENDPOINTS.VERIFY_OTP, {
      method: 'POST',
      body: JSON.stringify({ email, otp }),
    });
  },

  // Update password
  updatePassword: async (email: string, password: string): Promise<ApiResponse> => {
    return await apiRequest(AUTH_ENDPOINTS.UPDATE_PASSWORD, {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },
};

// Export token management functions
export { getStoredToken, setStoredToken, removeStoredToken }; 

export const userAPI = {
  // Fetch user profile by userId
  getUserProfile: async (userId: string) => {
    return await apiRequest(USER_ENDPOINTS.GET_PROFILE + `?userId=${userId}`);
  },
  // Update user profile by userId
  updateUserProfile: async (userId: string, data: any) => {
    return await apiRequest(USER_ENDPOINTS.UPDATE_PROFILE + `/${userId}` , {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },
};

export interface Batch {
  _id: string;
  title: string;
  subTitle: string;
  category: string;
  subCategory: string;
  actualPrice?: number;
  discountedPrice?: number;
  startDate?: string;
  endDate?: string;
  topic: string;
  instructor: any[];
  language?: string;
  subtitleLanguage?: string;
  courseDurations?: string;
  courseLevels?: string;
  courseThumbnail?: string;
  courseTrailer?: string;
  courseDescription?: string;
  schedule?: string[];
  whatYouWillGet?: string[];
  faq?: any[];
  isPaid?: boolean;
  createdBy?: any;
  featured?: boolean;
  welcomeMsg?: string;
  congratulationsMsg?: string;
  createdAt?: string;
  status?: string;
}

// Fetch all batches/courses
export async function fetchBatches(): Promise<Batch[]> {
  const res = await fetch(`${API_BASE_URL}/course/getHomeCourses`);
  if (!res.ok) throw new Error('Failed to fetch batches');
  const json = await res.json();
  // The data is in json.data.courses
  return json.data.courses;
} 

export interface TestSeriesTestSectionQuestionOption {
  name: string;
  _id: string;
}

export interface TestSeriesTestSectionQuestion {
  question: string;
  options: TestSeriesTestSectionQuestionOption[];
  correctAns: string;
  _id: string;
}

export interface TestSeriesTestSection {
  title: string;
  _id: string;
  negativeMarking: boolean;
  marksPerQuestion: number;
  questions: TestSeriesTestSectionQuestion[];
  isOptional: boolean;
  isFixedTiming: boolean;
}

export interface TestSeriesTest {
  testTitle: string;
  _id: string;
  testDescription: string;
  testStatus: string;
  status: string;
  noOfQuestions: number;
  totalMarks: number;
  totalDuration: string;
  sortingOrder: boolean;
  allowPdfMaterialDownload: boolean;
  startDate: string;
  endDate: string;
  testMaterial: string | null;
  createdAt: string;
  testSections: TestSeriesTestSection[];
}

export interface TestSeries {
  _id: string;
  title: string;
  createdBy?: string;
  createdAt?: string;
  status?: string;
  price?: number | null;
  sortBy?: number;
  isEnabled?: boolean;
  tests?: TestSeriesTest[];
  actualPrice?: number;
  discountedPrice?: number;
  isPaid?: boolean;
  numberOfTests?: number;
  whatYoullGet?: string[];
  description?: string;
}

export const testSeriesAPI = {
  getAll: async (): Promise<TestSeries[]> => {
    const res = await apiRequest<{ data: TestSeries[] }>(TEST_SERIES_ENDPOINTS.GET_ALL);
    if (Array.isArray(res.data)) return res.data;
    if (res.data && Array.isArray((res.data as any).data)) return (res.data as any).data;
    return [];
  },
  getById: async (id: string): Promise<TestSeries | null> => {
    const res = await apiRequest<{ data: TestSeries[] }>(`${TEST_SERIES_ENDPOINTS.GET_DETAIL}?id=${id}`);
    if (Array.isArray(res.data) && res.data.length > 0) return res.data[0];
    if (res.data && Array.isArray((res.data as any).data) && (res.data as any).data.length > 0) return (res.data as any).data[0];
    return null;
  },
}; 

// Fetch curriculum for a course by courseId
export async function fetchCourseCurriculum(courseId: string) {
  const res = await apiRequest(`/course/getCourses?id=${courseId}`);
  // The backend returns an array, so return the first item (the course)
  if (res && res.data && Array.isArray(res.data)) {
    return res.data[0];
  }
  return null;
} 