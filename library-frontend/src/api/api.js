import axios from 'axios';

// Create axios instance with default config
const api = axios.create({
  baseURL: 'http://localhost:8082/api', // Directly point to the backend
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  withCredentials: true
});

// Add a request interceptor to include the auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add a response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Handle specific status codes
      if (error.response.status === 401) {
        // Handle unauthorized
        console.error('Unauthorized access - please log in');
      } else if (error.response.status === 403) {
        // Handle forbidden
        console.error('You do not have permission to perform this action');
      } else if (error.response.status === 404) {
        console.error('The requested resource was not found');
      }
    } else if (error.request) {
      // The request was made but no response was received
      console.error('No response received from server');
    } else {
      // Something happened in setting up the request
      console.error('Error setting up request:', error.message);
    }
    
    return Promise.reject(error);
  }
);

// API methods
export const borrowsApi = {
  getAll: () => api.get('/borrows'),
  getById: (id) => api.get(`/borrows/${id}`),
  create: (data) => api.post('/borrows', data),
  update: (id, data) => api.put(`/borrows/${id}`, data),
  markAsReturned: async (id, returnDate) => {
    try {
      // First get the current borrow record
      const response = await api.get(`/borrows/${id}`);
      const borrow = response.data;
      
      // Format the data for the backend
      const updateData = {
        id: borrow.id,
        bookId: borrow.bookId || (borrow.book ? borrow.book.id : null),
        userId: borrow.userId,
        borrowDate: borrow.borrowDate,
        returnDate: returnDate,
        returned: true
      };
      
      // Make sure we have all required fields
      if (!updateData.bookId || !updateData.userId) {
        throw new Error('Missing required book or user information');
      }
      
      return api.put(`/borrows/${id}`, updateData);
    } catch (error) {
      console.error('Error in markAsReturned:', error);
      throw error;
    }
  },
  delete: (id) => api.delete(`/borrows/${id}`)
};

export const booksApi = {
  getAll: () => api.get('/books'),
  getById: (id) => api.get(`/books/${id}`),
  create: (data) => api.post('/books', data),
  update: (id, data) => api.put(`/books/${id}`, data),
  delete: (id) => api.delete(`/books/${id}`)
};

export const usersApi = {
  getAll: () => api.get('/users'),
  getById: (id) => api.get(`/users/${id}`),
  create: (data) => api.post('/users', data),
  update: (id, data) => api.put(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`)
};

export default api;
