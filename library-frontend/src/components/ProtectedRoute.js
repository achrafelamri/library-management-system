import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CircularProgress, Box, Typography, Alert } from '@mui/material';

/**
 * ProtectedRoute component that handles authentication and authorization
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components to render if authorized
 * @param {string} [props.requiredRole] - Required role to access the route (e.g., 'ADMIN', 'LIBRARIAN')
 * @param {string} [props.redirectPath] - Path to redirect if not authorized (default: '/login' or '/unauthorized')
 * @returns {JSX.Element} - Rendered component or redirect
 */
const ProtectedRoute = ({ children, requiredRole, redirectPath }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [authError, setAuthError] = useState(null);
  const location = useLocation();


  // Check authentication status when component mounts
  useEffect(() => {
    const checkAuth = async () => {
      try {
        // This will trigger the isAuthenticated check which now includes token validation
        if (!isAuthenticated()) {
          setAuthError('Authentication required. Please log in.');
        }
      } catch (error) {
        console.error('Authentication check failed:', error);
        setAuthError('Failed to verify authentication status.');
      } finally {
        setIsCheckingAuth(false);
      }
    };

    checkAuth();
  }, [isAuthenticated]);
  
  // Show loading indicator while checking authentication
  if (loading || isCheckingAuth) {
    return (
      <Box 
        display="flex" 
        flexDirection="column" 
        alignItems="center" 
        justifyContent="center" 
        minHeight="60vh"
      >
        <CircularProgress size={60} thickness={4} />
        <Typography variant="h6" sx={{ mt: 2 }}>Verifying authentication...</Typography>
      </Box>
    );
  }
  
  // Handle authentication errors
  if (authError) {
    return (
      <Box 
        display="flex" 
        flexDirection="column" 
        alignItems="center" 
        justifyContent="center" 
        minHeight="60vh"
        p={3}
      >
        <Alert severity="error" sx={{ mb: 2, width: '100%', maxWidth: 600 }}>
          {authError}
        </Alert>
        <Typography variant="body1" sx={{ mt: 2 }}>
          Redirecting to login page...
        </Typography>
      </Box>
    );
  }
  
  // If not authenticated, redirect to login with return URL
  if (!isAuthenticated()) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  
  // Check if user has the required role if specified
  if (requiredRole === 'ADMIN' && !isAdmin()) {
    // If no custom redirect path is provided, use '/unauthorized' as default
    const to = redirectPath || '/unauthorized';
    return <Navigate to={to} state={{ from: location }} replace />;
  }
  
  // If authenticated, render the children
  return children;
};

export default ProtectedRoute; 