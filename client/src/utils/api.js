import axios from 'axios';

const API = axios.create({
    baseURL: '/api',
    headers: { 'Content-Type': 'application/json' },
});

// Attach token to every request automatically
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('pt_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// Handle 401 globally
API.interceptors.response.use(
    (res) => res,
    (err) => {
        if (err.response?.status === 401) {
            localStorage.removeItem('pt_token');
            window.location.href = '/';
        }
        return Promise.reject(err);
    }
);

// ─── Auth ─────────────────────────────────────────────────────────────────────
export const authAPI = {
    register: (data) => API.post('/auth/register', data),
    login: (data) => API.post('/auth/login', data),
    getMe: () => API.get('/auth/me'),
    updateProfile: (data) => API.put('/auth/updateprofile', data),
    changePassword: (data) => API.put('/auth/changepassword', data),
};

export default API;
