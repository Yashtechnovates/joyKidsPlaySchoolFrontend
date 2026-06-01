// src/services/staffAPI.js
import { apiCall, createAPI } from './apiClient';

const BASE_PATH = '/staff';

export const staffAPI = {
  ...createAPI(BASE_PATH),
  
  // Additional custom methods
  getByCategory: (category) => apiCall(`${BASE_PATH}/category/${category}`),
  getByRole: (role) => apiCall(`${BASE_PATH}?role=${role}`),
  getTeachers: () => apiCall(`${BASE_PATH}/category/teachers`),
  getSupportStaff: () => apiCall(`${BASE_PATH}/category/support`),
};

// Individual exports
export const getAllStaff = () => apiCall(BASE_PATH);
export const getStaffById = (id) => apiCall(`${BASE_PATH}/${id}`);
export const createStaff = (data) => apiCall(BASE_PATH, 'POST', data);
export const updateStaff = (id, data) => apiCall(`${BASE_PATH}/${id}`, 'PUT', data);
export const deleteStaff = (id) => apiCall(`${BASE_PATH}/${id}`, 'DELETE');
export const getStaffByCategory = (category) => apiCall(`${BASE_PATH}/category/${category}`);