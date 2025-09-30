import axios from 'axios';
import Cookies from 'js-cookie';

const API_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

// Create axios instance
const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = Cookies.get('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      Cookies.remove('token');
      Cookies.remove('user');
      if (typeof window !== 'undefined') {
        window.location.href = '/auth/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  // Register user
  register: async (userData) => {
    try {
      const response = await api.post('/auth/local/register', {
        username: userData.username,
        email: userData.email,
        password: userData.password,
        role: userData.role
      });
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error?.message || 'Registration failed'
      };
    }
  },

  // Login user
  login: async (credentials) => {
    try {
      const response = await api.post('/auth/local', {
        identifier: credentials.email,
        password: credentials.password
      });
      
      const { jwt, user } = response.data;
      
      // Store token and user data
      Cookies.set('token', jwt, { expires: 30 });
      Cookies.set('user', JSON.stringify(user), { expires: 30 });
      
      return {
        success: true,
        data: { token: jwt, user }
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error?.message || 'Login failed'
      };
    }
  },

  // Logout user
  logout: () => {
    Cookies.remove('token');
    Cookies.remove('user');
    if (typeof window !== 'undefined') {
      window.location.href = '/auth/login';
    }
  },

  // Get current user
  getCurrentUser: async () => {
    try {
      const response = await api.get('/users/me?populate=role');
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error?.message || 'Failed to get user'
      };
    }
  },

  // Forgot password
  forgotPassword: async (email) => {
    try {
      const response = await api.post('/auth/forgot-password', { email });
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error?.message || 'Failed to send reset email'
      };
    }
  },

  // Reset password
  resetPassword: async (code, password, passwordConfirmation) => {
    try {
      const response = await api.post('/auth/reset-password', {
        code,
        password,
        passwordConfirmation
      });
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error?.message || 'Failed to reset password'
      };
    }
  }
};

// Courses API
export const coursesAPI = {
  // Get all courses
  getAll: async (filters = {}) => {
    try {
      const queryParams = new URLSearchParams();
      
      // Add population
      queryParams.append('populate[0]', 'modules');
      queryParams.append('populate[1]', 'instructor');
      queryParams.append('populate[2]', 'categories');
      queryParams.append('populate[3]', 'image');
      
      // Add filters
      Object.keys(filters).forEach(key => {
        if (filters[key]) {
          queryParams.append(`filters[${key}][$contains]`, filters[key]);
        }
      });
      
      const response = await api.get(`/courses?${queryParams.toString()}`);
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error?.message || 'Failed to fetch courses'
      };
    }
  },

  // Get course by ID
  getById: async (id) => {
    try {
      const response = await api.get(`/courses/${id}?populate=*`);
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error?.message || 'Failed to fetch course'
      };
    }
  },

  // Get user's enrolled courses
  getEnrolledCourses: async () => {
    try {
      const response = await api.get('/courses?filters[students][$contains]=me&populate=*');
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error?.message || 'Failed to fetch enrolled courses'
      };
    }
  }
};

// Modules API
export const modulesAPI = {
  // Get modules for a course
  getByCourse: async (courseId) => {
    try {
      const response = await api.get(`/modules?filters[course][id][$eq]=${courseId}&populate=*`);
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error?.message || 'Failed to fetch modules'
      };
    }
  },

  // Get module by ID
  getById: async (id) => {
    try {
      const response = await api.get(`/modules/${id}?populate=*`);
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error?.message || 'Failed to fetch module'
      };
    }
  }
};

// Users API
export const usersAPI = {
  // Update user profile
  updateProfile: async (userId, data) => {
    try {
      const response = await api.put(`/users/${userId}`, data);
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error?.message || 'Failed to update profile'
      };
    }
  },

  // Get user progress
  getProgress: async () => {
    try {
      const response = await api.get('/user-progress?populate=*');
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error?.message || 'Failed to fetch progress'
      };
    }
  }
};

export default api;