import type { RouteObject } from 'react-router-dom';
import { redirect } from 'react-router-dom';
import { MainLayout } from '@components/app/MainLayout';
import { RouteErrorBoundary } from './routeErrorBoundary';

const requireAuth = () => {
    const token = localStorage.getItem('token');
    if (!token) {
        throw redirect('/login');
    }
    return null;
};

export const privateRoutes: RouteObject = {
    path: '/',
    element: <MainLayout />,
    loader: requireAuth,
    errorElement: <RouteErrorBoundary />,
    children: [
        {
            index: true,
            lazy: async () => {
                const module = await import('@features/posts/FeedPage');
                return { Component: module.FeedPage };
            },
        },
        {
            path: 'profile/:userId',
            lazy: async () => {
                const module = await import('@features/profile/ProfilePage');
                return { Component: module.ProfilePage };
            },
        },
        {
            path: 'notifications',
            lazy: async () => {
                const module = await import('@features/notifications/NotificationsPage');
                return { Component: module.NotificationsPage };
            },
        },
    ],
};
