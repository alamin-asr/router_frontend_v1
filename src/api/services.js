import api from './client';

// ── Auth ─────────────────────────────────────────────────────────────────────
export const authApi = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  logout: () => api.post('/auth/logout'),
  refreshToken: (token) => api.post('/auth/refresh', { refreshToken: token }),
};

// ── User ─────────────────────────────────────────────────────────────────────
export const userApi = {
  getMe: () => api.get('/users/me'),
  updateMe: (data) => api.put('/users/me', data),
};

// ── Events ───────────────────────────────────────────────────────────────────
export const eventsApi = {
  getUpcoming: () => api.get('/events/upcoming'),
  getPast: () => api.get('/events/past'),
  create: (data) => api.post('/events', data),
  update: (id, data) => api.put(`/events/${id}`, data),
  delete: (id) => api.delete(`/events/${id}`),
};

// ── Workshops ─────────────────────────────────────────────────────────────────
export const workshopsApi = {
  getAll: () => api.get('/workshops'),
  getOne: (id) => api.get(`/workshops/${id}`),
  create: (data) => api.post('/workshops', data),
  update: (id, data) => api.put(`/workshops/${id}`, data),
  delete: (id) => api.delete(`/workshops/${id}`),
  register: (workshopId, experienceLevel) => api.post('/workshops/register', { workshopId, experienceLevel }),
  getMyRegistrations: () => api.get('/workshops/my-registrations'),
};

// ── Competitions ──────────────────────────────────────────────────────────────
export const competitionsApi = {
  getAll: () => api.get('/competitions'),
  create: (data) => api.post('/competitions', data),
  update: (id, data) => api.put(`/competitions/${id}`, data),
  delete: (id) => api.delete(`/competitions/${id}`),
  register: (data) => api.post('/competitions/register', data),
  getMyRegistrations: () => api.get('/competitions/my-registrations'),
};

// ── Projects ──────────────────────────────────────────────────────────────────
export const projectsApi = {
  getAll: (category) => api.get('/projects', { params: category ? { category } : {} }),
  getFeatured: () => api.get('/projects/featured'),
  create: (data) => api.post('/projects', data),
  update: (id, data) => api.put(`/projects/${id}`, data),
  delete: (id) => api.delete(`/projects/${id}`),
};

// ── Announcements ─────────────────────────────────────────────────────────────
export const announcementsApi = {
  getAll: () => api.get('/announcements'),
  create: (data) => api.post('/announcements', data),
  update: (id, data) => api.put(`/announcements/${id}`, data),
  delete: (id) => api.delete(`/announcements/${id}`),
};

// ── Gallery ───────────────────────────────────────────────────────────────────
export const galleryApi = {
  getAll: (category) => api.get('/gallery', { params: category ? { category } : {} }),
  create: (data) => api.post('/gallery', data),
  delete: (id) => api.delete(`/gallery/${id}`),
};

// ── Admin ─────────────────────────────────────────────────────────────────────
export const adminApi = {
  getStats: () => api.get('/admin/stats'),
  getMembers: (params) => api.get('/admin/members', { params }),
};
