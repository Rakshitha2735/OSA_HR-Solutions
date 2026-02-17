import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "/api";

const api = axios.create({
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

const fullPath = (path) => {
  if (!API_URL) return path;
  const base = API_URL.replace(/\/$/, "");
  return path.startsWith("/") ? `${base}${path}` : `${base}/${path}`;
};

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.data?.message) {
      error.message = error.response.data.message;
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  signup: (data) => api.post(fullPath("/auth/signup"), data),
  login: (data) => api.post(fullPath("/auth/login"), data),
  logout: () => api.post(fullPath("/auth/logout")),
};

export const employeeAPI = {
  getAll: () => api.get(fullPath("/employees")),
  getById: (id) => api.get(fullPath(`/employees/${id}`)),
  create: (data) => api.post(fullPath("/employees"), data),
  update: (id, data) => api.put(fullPath(`/employees/${id}`), data),
  delete: (id) => api.delete(fullPath(`/employees/${id}`)),
  getProfile: () => api.get(fullPath("/employees/profile")),
};

export const leaveAPI = {
  getAll: () => api.get(fullPath("/leaves")),
  getById: (id) => api.get(fullPath(`/leaves/${id}`)),
  create: (data) => api.post(fullPath("/leaves"), data),
  update: (id, data) => api.put(fullPath(`/leaves/${id}`), data),
  delete: (id) => api.delete(fullPath(`/leaves/${id}`)),
  approve: (id) => api.put(fullPath(`/leaves/${id}/approve`)),
  reject: (id) => api.put(fullPath(`/leaves/${id}/reject`)),
};

export const payrollAPI = {
  getAll: () => api.get(fullPath("/payroll")),
  getById: (id) => api.get(fullPath(`/payroll/${id}`)),
  create: (data) => api.post(fullPath("/payroll"), data),
  update: (id, data) => api.put(fullPath(`/payroll/${id}`), data),
  generateSlip: (id) => api.get(fullPath(`/payroll/${id}/slip`)),
};

export const profileAPI = {
  getProfile: (userId) => {
    // If no userId provided, call the token-based endpoint
    const path = userId ? `/profile/${userId}` : `/profile/me`;
    return api.get(fullPath(path));
  },
  updateProfile: (userId, data) => {
    const path = userId ? `/profile/${userId}` : `/profile/me`;
    return api.put(fullPath(path), data);
  },
};

export default api;
