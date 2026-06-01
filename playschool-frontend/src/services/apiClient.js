// src/services/apiClient.js
const API_BASE_URL = 'http://localhost:5000/api';

// Helper function for API calls
export const apiCall = async (endpoint, method = 'GET', body = null) => {
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
  };

  if (body) {
    options.body = JSON.stringify(body);
  }
  
  try {
    console.log(`📡 API Call: ${method} ${API_BASE_URL}${endpoint}`);
    const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }
    
    console.log(`✅ API Success: ${endpoint}`, data);
    
    // CRITICAL FIX: Extract the data array from the response
    // Backend returns { success: true, data: [...], total, page, totalPages }
    if (data && data.success === true && Array.isArray(data.data)) {
      console.log(`📦 Extracted ${data.data.length} items from data.data`);
      return data.data;
    }
    
    // If it's already an array, return it directly
    if (Array.isArray(data)) {
      return data;
    }
    
    return data;
  } catch (error) {
    console.error(`❌ API Error ${endpoint}:`, error);
    throw error;
  }
};

// Base CRUD operations generator
export const createAPI = (basePath) => ({
  getAll: () => apiCall(basePath),
  getById: (id) => apiCall(`${basePath}/${id}`),
  create: (data) => apiCall(basePath, 'POST', data),
  update: (id, data) => apiCall(`${basePath}/${id}`, 'PUT', data),
  delete: (id) => apiCall(`${basePath}/${id}`, 'DELETE'),
});