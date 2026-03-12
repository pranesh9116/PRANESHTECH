import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        try { return JSON.parse(localStorage.getItem('employeeUser')); }
        catch { return null; }
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('employeeToken');
        if (!token) { setLoading(false); return; }

        api.get('/employee/auth/me')
            .then(({ data }) => {
                setUser(data.user);
            }).catch(() => {
                localStorage.removeItem('employeeToken');
                localStorage.removeItem('employeeUser');
                setUser(null);
            }).finally(() => setLoading(false));
    }, []);

    const login = async (email, password) => {
        const { data } = await api.post('/employee/auth/login', { email, password });
        localStorage.setItem('employeeToken', data.token);
        localStorage.setItem('employeeUser', JSON.stringify(data.user));
        setUser(data.user);
        return data.user;
    };

    const logout = () => {
        localStorage.removeItem('employeeToken');
        localStorage.removeItem('employeeUser');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
