import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authAPI } from '../utils/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Load user on mount if token exists
    useEffect(() => {
        const token = localStorage.getItem('pt_token');
        if (token) {
            authAPI
                .getMe()
                .then((res) => setUser(res.data.user))
                .catch(() => localStorage.removeItem('pt_token'))
                .finally(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, []);

    const login = useCallback(async (email, password) => {
        const res = await authAPI.login({ email, password });
        localStorage.setItem('pt_token', res.data.token);
        setUser(res.data.user);
        return res.data;
    }, []);

    const register = useCallback(async (name, email, password) => {
        const res = await authAPI.register({ name, email, password });
        localStorage.setItem('pt_token', res.data.token);
        setUser(res.data.user);
        return res.data;
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem('pt_token');
        setUser(null);
    }, []);

    const updateProfile = useCallback(async (data) => {
        const res = await authAPI.updateProfile(data);
        setUser(res.data.user);
        return res.data;
    }, []);

    return (
        <AuthContext.Provider
            value={{ user, loading, login, register, logout, updateProfile, isAdmin: user?.role === 'admin' }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
};
