import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:4000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true
})

// Add request interceptor to see all requests
API.interceptors.request.use(
  (config) => {
    console.log('🚀 Making API request:', config.method?.toUpperCase(), config.url);
    console.log('🚀 Request data:', config.data);
    const token = localStorage.getItem('token') || sessionStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    console.log('❌ Request interceptor error:', error);
    return Promise.reject(error)
  }
)

// Add response interceptor to see all responses
API.interceptors.response.use(
  (response) => {
    console.log('✅ API response success:', response.status, response.data);
    return response;
  },
  (error) => {
    console.log('❌ API response error:', {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
      config: {
        url: error.config?.url,
        method: error.config?.method,
        data: error.config?.data
      }
    });
    return Promise.reject(error);
  }
)

// BACKEND ENDPOINTS - UPDATED TO MATCH YOUR BACKEND
export const loginUser = (credentials) => {
  console.log('📤 loginUser called with:', credentials);
  return API.post('/auth/login', { 
    email: credentials.email,
    password: credentials.password 
  })
}

export const registerUser = (userData) => {
  console.log('📤 registerUser called with:', userData);
  return API.post('/auth/signup', {
    username: userData.username,
    email: userData.email,
    password: userData.password,
    name: userData.username
  })
}

export const getCurrentUser = () => {
  console.log('📤 getCurrentUser called');
  return API.get('/auth/me')
}

export default API