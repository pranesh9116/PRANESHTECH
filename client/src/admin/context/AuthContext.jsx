import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        try { return JSON.parse(localStorage.getItem('adminUser')); }
        catch { return null; }
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('adminToken');
        if (!token) { setLoading(false); return; }
        axios.get('/api/admin/auth/me', {
            headers: { Authorization: `Bearer ${token}` }
        }).then(({ data }) => {
            setUser(data.user);
        }).catch(() => {
            localStorage.removeItem('adminToken');
            localStorage.removeItem('adminUser');
            setUser(null);
        }).finally(() => setLoading(false));
    }, []);

    const login = async (email, password) => {
        const { data } = await axios.post('/api/admin/auth/login', { email, password });
        localStorage.setItem('adminToken', data.token);
        localStorage.setItem('adminUser', JSON.stringify(data.user));
        setUser(data.user);
        return data.user;
    };

    const logout = () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
