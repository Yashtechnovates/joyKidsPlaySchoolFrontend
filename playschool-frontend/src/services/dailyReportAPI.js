// // src/services/dailyReportAPI.js
// import { apiCall, createAPI } from './apiClient';

// const BASE_PATH = '/dailyreports';

// // Using base CRUD operations
// export const dailyReportAPI = {
//   ...createAPI(BASE_PATH),
  
//   // Additional custom methods
//   getByDate: (date) => apiCall(`${BASE_PATH}?date=${date}`),
//   getTodayReports: () => apiCall(`${BASE_PATH}/today`),
//   getByStudentId: (studentId) => apiCall(`${BASE_PATH}/student/${studentId}`),
//   getByDateRange: (startDate, endDate) => apiCall(`${BASE_PATH}/range?start=${startDate}&end=${endDate}`),
// };

// // Individual exports for specific use cases
// export const getAllDailyReports = () => apiCall(BASE_PATH);
// export const getDailyReportById = (id) => apiCall(`${BASE_PATH}/${id}`);
// export const createDailyReport = (data) => apiCall(BASE_PATH, 'POST', data);
// export const updateDailyReport = (id, data) => apiCall(`${BASE_PATH}/${id}`, 'PUT', data);
// export const deleteDailyReport = (id) => apiCall(`${BASE_PATH}/${id}`, 'DELETE');


// src/services/dailyReportAPI.js
import { apiCall, createAPI } from './apiClient';

const BASE_PATH = '/dailyreports';

// Create base CRUD operations
const baseAPI = createAPI(BASE_PATH);

// Override getAll to handle the response structure correctly
export const dailyReportAPI = {
  // Override getAll to extract data from response
  getAll: async () => {
    const response = await apiCall(BASE_PATH, 'GET');
    console.log('DailyReport API Response:', response);
    
    // Handle different response structures
    if (response && response.success === true && Array.isArray(response.data)) {
      return response.data;
    }
    if (Array.isArray(response)) {
      return response;
    }
    if (response && Array.isArray(response.data)) {
      return response.data;
    }
    return [];
  },
  
  getById: baseAPI.getById,
  create: baseAPI.create,
  update: baseAPI.update,
  delete: baseAPI.delete,
  
  // Additional custom methods
  getByDate: (date) => apiCall(`${BASE_PATH}?date=${date}`),
  getTodayReports: () => apiCall(`${BASE_PATH}/today`),
  getByStudentId: (studentId) => apiCall(`${BASE_PATH}/student/${studentId}`),
  getByDateRange: (startDate, endDate) => apiCall(`${BASE_PATH}/range?start=${startDate}&end=${endDate}`),
};

// Individual exports
export const getAllDailyReports = () => dailyReportAPI.getAll();
export const getDailyReportById = (id) => apiCall(`${BASE_PATH}/${id}`);
export const createDailyReport = (data) => apiCall(BASE_PATH, 'POST', data);
export const updateDailyReport = (id, data) => apiCall(`${BASE_PATH}/${id}`, 'PUT', data);
export const deleteDailyReport = (id) => apiCall(`${BASE_PATH}/${id}`, 'DELETE');