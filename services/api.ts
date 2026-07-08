import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

// Base API URL configuration supporting local development and production
const LOCAL_IP = 'http://192.168.1.28:5000/api';

const BASE_URL = __DEV__ ? LOCAL_IP : 'https://admissionx.com/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 6000,
  headers: {
    'Content-Type': 'application/json',
    'User-Agent': 'Mozilla/5.0 (Linux; Android 13; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Mobile Safari/537.36',
    'Origin': 'https://admissionx.com',
  },
});

// Request interceptor to add JWT token from secure storage
api.interceptors.request.use(async (config) => {
  try {
    const token = await SecureStore.getItemAsync('adx_student_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      config.headers.Cookie = `adx_student=${token}`;
    }
  } catch (error) {
    console.error('Error fetching token from SecureStore:', error);
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default api;
