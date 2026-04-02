// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/router/index.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { Landing } from '../pages/Landing';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Dashboard } from '../pages/Dashboard';
import { Tasks } from '../pages/Tasks';
import { Analytics } from '../pages/Analytics';
import { NotFound } from '../pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Landing />,
  },
  {
    path: '/',
    element: <DashboardLayout />,
    children: [
      {
        path: 'dashboard',
        element: <Dashboard />,
      },
      {
        path: 'tasks',
        element: <Tasks />,
      },
      {
        path: 'analytics',
        element: <Analytics />,
      }
    ],
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);
