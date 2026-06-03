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
    
    // SPECIAL HANDLING for /staff endpoint - it returns categorized object
    if (endpoint === '/staff' && data && (data.teachers !== undefined || data.support !== undefined)) {
      console.log('📦 Staff data is already categorized:', { 
        teachers: data.teachers?.length || 0, 
        support: data.support?.length || 0 
      });
      return data;
    }
    
    // Extract the data array from the response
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

// ============ STAFF SPECIFIC API (with categorization handling) ============
export const staffAPI = {
  // Get all staff - returns categorized object { teachers: [], support: [] }
  getAll: async () => {
    const data = await apiCall('/staff');
    console.log('staffAPI.getAll raw data:', data);
    
    // If backend already returns categorized data, use it directly
    if (data && (data.teachers !== undefined || data.support !== undefined)) {
      console.log('Using categorized data from backend');
      return {
        teachers: data.teachers || [],
        support: data.support || [],
        total: (data.teachers?.length || 0) + (data.support?.length || 0)
      };
    }
    
    // If backend returns array, categorize it
    if (Array.isArray(data)) {
      console.log('Categorizing array data, length:', data.length);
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
      
      console.log('Categorized result:', { teachers: teachers.length, support: support.length });
      return { teachers, support, total: data.length };
    }
    
    console.warn('Unexpected staff data format:', data);
    return { teachers: [], support: [], total: 0 };
  },
  
  // Get total staff count for dashboard
  getTotalCount: async () => {
    try {
      const data = await apiCall('/staff');
      console.log('getTotalCount raw data:', data);
      
      if (data && (data.teachers !== undefined || data.support !== undefined)) {
        const total = (data.teachers?.length || 0) + (data.support?.length || 0);
        console.log('Total from categorized data:', total);
        return total;
      }
      if (Array.isArray(data)) {
        console.log('Total from array:', data.length);
        return data.length;
      }
      return 0;
    } catch (error) {
      console.error('Error fetching staff count:', error);
      return 0;
    }
  },
  
  // Get categorized staff for StudentsStaff component
  getCategorizedStaff: async () => {
    const data = await apiCall('/staff');
    console.log('getCategorizedStaff raw data:', data);
    
    if (data && (data.teachers !== undefined || data.support !== undefined)) {
      console.log('Returning categorized data directly');
      return {
        teachers: data.teachers || [],
        support: data.support || [],
        total: (data.teachers?.length || 0) + (data.support?.length || 0)
      };
    }
    
    if (Array.isArray(data)) {
      console.log('Categorizing array data');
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
      
      console.log('Categorized result:', { teachers: teachers.length, support: support.length });
      return { teachers, support, total: data.length };
    }
    
    console.warn('No staff data found, returning empty arrays');
    return { teachers: [], support: [], total: 0 };
  }
};

// ============ DASHBOARD API ============
export const dashboardAPI = {
  // Get students count
  getStudentsCount: async () => {
    try {
      const students = await apiCall('/students');
      const count = Array.isArray(students) ? students.length : 0;
      console.log('Students count:', count);
      return count;
    } catch (error) {
      console.error('Error fetching students count:', error);
      return 0;
    }
  },

  // Get staff count (uses the categorized method)
  getStaffCount: async () => {
    try {
      const count = await staffAPI.getTotalCount();
      console.log('Staff count from API:', count);
      return count;
    } catch (error) {
      console.error('Error fetching staff count:', error);
      return 0;
    }
  },

  // Get activities count (daily reports)
  getActivitiesCount: async () => {
    try {
      const reports = await apiCall('/dailyreports');
      const count = Array.isArray(reports) ? reports.length : 0;
      console.log('Activities count:', count);
      return count;
    } catch (error) {
      console.error('Error fetching activities count:', error);
      return 0;
    }
  },

  // Get all dashboard data at once
  getAllDashboardData: async () => {
    try {
      const [studentsCount, staffCount, activitiesCount] = await Promise.all([
        dashboardAPI.getStudentsCount(),
        dashboardAPI.getStaffCount(),
        dashboardAPI.getActivitiesCount()
      ]);
      
      console.log('📊 Dashboard Data Final:', { studentsCount, staffCount, activitiesCount });
      
      return {
        studentsCount,
        staffCount,
        activitiesCount
      };
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      return {
        studentsCount: 0,
        staffCount: 0,
        activitiesCount: 0
      };
    }
  }
};

// ============ STUDENT API ============
export const studentAPI = {
  getAll: () => apiCall('/students'),
  getById: (id) => apiCall(`/students/${id}`),
  create: (data) => apiCall('/students', 'POST', data),
  update: (id, data) => apiCall(`/students/${id}`, 'PUT', data),
  delete: (id) => apiCall(`/students/${id}`, 'DELETE'),
  getCount: async () => {
    const students = await apiCall('/students');
    return Array.isArray(students) ? students.length : 0;
  }
};

// ============ EVENT API ============
export const eventAPI = {
  getAll: () => apiCall('/events'),
  getById: (id) => apiCall(`/events/${id}`),
  create: (data) => apiCall('/events', 'POST', data),
  update: (id, data) => apiCall(`/events/${id}`, 'PUT', data),
  delete: (id) => apiCall(`/events/${id}`, 'DELETE'),
};

// ============ MATERIAL API ============
export const materialAPI = {
  getAll: () => apiCall('/playmaterial'),
  getById: (id) => apiCall(`/playmaterial/${id}`),
  create: (data) => apiCall('/playmaterial', 'POST', data),
  update: (id, data) => apiCall(`/playmaterial/${id}`, 'PUT', data),
  delete: (id) => apiCall(`/playmaterial/${id}`, 'DELETE'),
};

// ============ INFRASTRUCTURE API ============
export const infrastructureAPI = {
  getAll: () => apiCall('/infrastructure'),
  getById: (id) => apiCall(`/infrastructure/${id}`),
  create: (data) => apiCall('/infrastructure', 'POST', data),
  update: (id, data) => apiCall(`/infrastructure/${id}`, 'PUT', data),
  delete: (id) => apiCall(`/infrastructure/${id}`, 'DELETE'),
};

// ============ REPORT API ============
export const reportAPI = {
  getAll: () => apiCall('/dailyreports'),
  getById: (id) => apiCall(`/dailyreports/${id}`),
  create: (data) => apiCall('/dailyreports', 'POST', data),
  update: (id, data) => apiCall(`/dailyreports/${id}`, 'PUT', data),
  delete: (id) => apiCall(`/dailyreports/${id}`, 'DELETE'),
};

// Export everything
export default {
  apiCall,
  createAPI,
  staffAPI,
  dashboardAPI,
  studentAPI,
  eventAPI,
  materialAPI,
  infrastructureAPI,
  reportAPI
};