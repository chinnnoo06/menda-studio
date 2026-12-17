import { createBrowserRouter } from 'react-router';
import { HomePage } from '@/pages/landing/HomePage';
import { dashboardRoutes } from './dashboardRoutes';

// Landing (`/` y páginas públicas) y dashboard (acceso y paneles) en un solo router.
export const router = createBrowserRouter([{ path: '/', element: <HomePage /> }, ...dashboardRoutes]);
