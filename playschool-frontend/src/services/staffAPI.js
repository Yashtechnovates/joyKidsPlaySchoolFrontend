// src/services/staffAPI.js
import { apiCall, createAPI } from './apiClient';

const BASE_PATH = '/staff';

export const staffAPI = {
  ...createAPI(BASE_PATH),
  
  // Get staff by category
  getByCategory: (category) => apiCall(`${BASE_PATH}/category/${category}`),
  getByRole: (role) => apiCall(`${BASE_PATH}?role=${role}`),
  
  // Get teachers only
  getTeachers: () => apiCall(`${BASE_PATH}/category/teachers`),
  
  // Get support staff only
  getSupportStaff: () => apiCall(`${BASE_PATH}/category/support`),
  
  // ============ FIXED: Get staff as categorized object for StudentsStaff component ============
  getCategorizedStaff: async () => {
    try {
      // Fetch all staff - backend already returns { teachers: [], support: [] }
      const data = await apiCall(BASE_PATH);
      console.log('Raw staff data from API:', data);
      
      // Check if backend already returns categorized data
      if (data && (data.teachers !== undefined || data.support !== undefined)) {
        console.log('Backend returned categorized data directly');
        return {
          teachers: data.teachers || [],
          support: data.support || [],
          total: (data.teachers?.length || 0) + (data.support?.length || 0)
        };
      }
      
      // Fallback: If data is an array, categorize it
      if (Array.isArray(data)) {
        console.log('Data is array, categorizing...');
        const teachers = data.filter(staff => 
          staff.category === 'teachers' || 
          staff.role === 'Lead Teacher' || 
          staff.role === 'Principal' ||
          staff.role === 'Senior Coordinator' ||
          staff.role === 'Activity Trainer'
        );
        
        const support = data.filter(staff => 
          staff.category === 'support' || 
          staff.role === 'Support Staff'
        );
        
        console.log('Categorized - Teachers:', teachers.length, 'Support:', support.length);
        
        return {
          teachers: teachers,
          support: support,
          total: data.length
        };
      }
      
      // If neither, return empty
      console.warn('Unexpected staff data format:', data);
      return { teachers: [], support: [], total: 0 };
    } catch (error) {
      console.error('Error categorizing staff:', error);
      return { teachers: [], support: [], total: 0 };
    }
  },
  
  // ============ FIXED: Get total staff count for dashboard ============
  getTotalStaffCount: async () => {
    try {
      const data = await apiCall(BASE_PATH);
      if (data && (data.teachers !== undefined || data.support !== undefined)) {
        return (data.teachers?.length || 0) + (data.support?.length || 0);
      }
      if (Array.isArray(data)) {
        return data.length;
      }
      return 0;
    } catch (error) {
      console.error('Error fetching staff count:', error);
      return 0;
    }
  }
};

// Individual exports
export const getAllStaff = () => apiCall(BASE_PATH);
export const getStaffById = (id) => apiCall(`${BASE_PATH}/${id}`);
export const createStaff = (data) => apiCall(BASE_PATH, 'POST', data);
export const updateStaff = (id, data) => apiCall(`${BASE_PATH}/${id}`, 'PUT', data);
export const deleteStaff = (id) => apiCall(`${BASE_PATH}/${id}`, 'DELETE');
export const getStaffByCategory = (category) => apiCall(`${BASE_PATH}/category/${category}`);