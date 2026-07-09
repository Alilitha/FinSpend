import axios from 'axios';

// Use localhost for development, or your computer's IP for physical device
// For web: localhost works
// For physical device: use your computer's IP address
const API_URL = 'http://localhost:8000/api/v1';

console.log('🔌 API URL:', API_URL);

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

// Add response interceptor for debugging
api.interceptors.response.use(
  (response) => {
    console.log('✅ API Response:', response.status, response.config.url);
    return response;
  },
  (error) => {
    console.error('❌ API Error:', error.message);
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
    }
    return Promise.reject(error);
  }
);

export const authService = {
  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },
  
  register: async (data: {
    name: string;
    surname: string;
    id_number: string;
    phone_number: string;
    email: string;
    password: string;
  }) => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },
  
  sendOTP: async (phone_number: string) => {
    const response = await api.post('/auth/send-otp', { phone_number });
    return response.data;
  },
  
  verifyOTP: async (phone_number: string, otp: string) => {
    const response = await api.post('/auth/verify-otp', { phone_number, otp });
    return response.data;
  },
};

export const bankService = {
  connect: async (accountNumber: string, pin: string) => {
    const response = await api.post('/bank/connect', { account_number: accountNumber, pin });
    return response.data;
  },
  getBalance: async (accountNumber: string) => {
    const response = await api.get(`/bank/balance/${accountNumber}`);
    return response.data;
  },
};

export const voucherService = {
  create: async (data: {
    recipient_name: string;
    recipient_phone: string;
    amount: number;
    expiry_date: string;
    account_number: string;
  }) => {
    const response = await api.post('/voucher/create', data);
    return response.data;
  },
  get: async (voucherId: string) => {
    const response = await api.get(`/voucher/${voucherId}`);
    return response.data;
  },
};

export const paymentService = {
  process: async (data: {
    voucher_number: string;
    otp: string;
    amount: number;
    merchant_id: string;
  }) => {
    const response = await api.post('/payment/process', data);
    return response.data;
  },
};

export default api;
