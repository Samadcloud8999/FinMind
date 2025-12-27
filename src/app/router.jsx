import { createBrowserRouter, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import DashboardLayout from '../layouts/DashboardLayout';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import Dashboard from '../pages/dashboard/Dashboard';
import Analysis from '../pages/dashboard/Analysis';
import Simulator from '../pages/dashboard/Simulator';
import Expenses from '../pages/dashboard/Expenses';
import AIHelper from '../pages/dashboard/AIHelper';
import Statistics from '../pages/dashboard/Statistics';
import Profile from '../pages/profile/Profile';
import Settings from '../pages/profile/Settings';
import About from '../pages/public/About';
import Partners from '../pages/public/Partners';
import Contacts from '../pages/public/Contacts';
import NotFound from '../pages/NotFound';
import ProtectedRoute from './ProtectedRoute';

export const router = createBrowserRouter([
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },
  {
    path: '/',
    element: <ProtectedRoute><DashboardLayout /></ProtectedRoute>,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <Dashboard /> },
      { path: 'analysis', element: <Analysis /> },
      { path: 'simulator', element: <Simulator /> },
      { path: 'expenses', element: <Expenses /> },
      { path: 'ai-helper', element: <AIHelper /> },
      { path: 'statistics', element: <Statistics /> },
      { path: 'profile', element: <Profile /> },
      { path: 'settings', element: <Settings /> },
    ]
  },
  {
    path: '/info',
    element: <MainLayout />, // Обычный лейаут без сайдбара
    children: [
      { path: 'about', element: <About /> },
      { path: 'partners', element: <Partners /> },
      { path: 'contacts', element: <Contacts /> },
    ]
  },
  { path: '*', element: <NotFound /> }
]);