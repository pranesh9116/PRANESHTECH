import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('employeeToken');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

api.interceptors.response.use(
    (res) => res,
    (err) => {
        if (err.response?.status === 401 && !err.config.url.includes('/login')) {
            localStorage.removeItem('employeeToken');
            localStorage.removeItem('employeeUser');
            window.location.href = '/employee/login';
        }
        return Promise.reject(err);
    }
);

export default api;
