import { createBrowserRouter, redirect, RouterProvider } from 'react-router-dom';
import { publicRoutes } from './publicRoutes';
import { privateRoutes } from './privateRoutes';

const router = createBrowserRouter([
    ...publicRoutes,
    privateRoutes,
    { path: '*', loader: () => redirect('/') },
]);

export const AppRouter = () => {
    return <RouterProvider router={router} />;
};
