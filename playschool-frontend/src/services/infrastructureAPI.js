// src/services/infrastructureAPI.js
import { apiCall, createAPI } from './apiClient';

const BASE_PATH = '/infrastructure';

export const infrastructureAPI = {
  ...createAPI(BASE_PATH),
  
  // Additional custom methods
  getByCategory: (category) => apiCall(`${BASE_PATH}/category/${category}`),
  getFeaturedFacilities: () => apiCall(`${BASE_PATH}/featured`),
};

// Individual exports
export const getAllInfrastructure = () => apiCall(BASE_PATH);
export const getInfrastructureById = (id) => apiCall(`${BASE_PATH}/${id}`);
export const createInfrastructure = (data) => apiCall(BASE_PATH, 'POST', data);
export const updateInfrastructure = (id, data) => apiCall(`${BASE_PATH}/${id}`, 'PUT', data);
export const deleteInfrastructure = (id) => apiCall(`${BASE_PATH}/${id}`, 'DELETE');