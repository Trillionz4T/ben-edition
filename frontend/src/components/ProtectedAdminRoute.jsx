// components/ProtectedAdminRoute.jsx
import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import useAdminCheck from '../hooks/useAdminCheck';
import { PuffLoader } from "react-spinners";

const ProtectedAdminRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth0();
  const { isAdmin } = useAdminCheck();

  if (isLoading) {
    return (
      <div className='h-64 flexCenter'>
        <PuffLoader size={80} color="#555" aria-label='loading' />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className='h-64 flexCenter flex-col space-y-4'>
        <h2 className='text-2xl font-bold text-gray-800'>Authentication Required</h2>
        <p className='text-gray-600'>Please log in to access the admin dashboard.</p>
      </div>
    );
  }

  if (!isAdmin()) {
    return (
      <div className='h-64 flexCenter flex-col space-y-4'>
        <h2 className='text-2xl font-bold text-red-600'>Access Denied</h2>
        <p className='text-gray-600'>You don't have permission to access this page.</p>
        <p className='text-sm text-gray-500'>Only administrators can manage properties.</p>
      </div>
    );
  }

  return children;
};

export default ProtectedAdminRoute;