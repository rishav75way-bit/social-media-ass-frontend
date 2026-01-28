import type { RouteObject } from 'react-router-dom';
import { redirect } from 'react-router-dom';

const redirectIfAuthenticated = () => {
    const token = localStorage.getItem('token');
    if (token) {
        throw redirect('/');
    }
    return null;
};

export const publicRoutes: RouteObject[] = [
    {
        path: '/login',
        loader: redirectIfAuthenticated,
        lazy: async () => {
            const module = await import('@features/auth/LoginPage');
            return { Component: module.LoginPage };
        },
    },
    {
        path: '/register',
        loader: redirectIfAuthenticated,
        lazy: async () => {
            const module = await import('@features/auth/RegisterPage');
            return { Component: module.RegisterPage };
        },
    },
];
