import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useApp } from '../../lib/store';
import { AppRole } from '../../types';

export interface RequireRoleProps {
  allow: (AppRole | 'user')[];
}

export const RequireRole: React.FC<RequireRoleProps> = ({ allow }) => {
  const { currentUser } = useApp();
  const location = useLocation();

  // Map internal role 'citizen' to spec role 'user'
  const currentRole = currentUser.role === 'citizen' ? 'user' : currentUser.role;

  const authData = localStorage.getItem('bhoomi_auth');

  // If not logged in, redirect to login with return path
  if (!authData) {
    return <Navigate to={`/login?next=${encodeURIComponent(location.pathname)}`} replace />;
  }

  // Check if role is allowed
  const isAllowed = allow.includes(currentRole as any) || (allow.includes('user') && currentRole === 'user');

  if (!isAllowed) {
    // If logged in as user trying to access admin, send to /app
    if (currentRole === 'user') {
      return <Navigate to="/app" replace />;
    }
    // If logged in as staff trying to access /app, send to /admin
    return <Navigate to="/admin" replace />;
  }

  return <Outlet />;
};
