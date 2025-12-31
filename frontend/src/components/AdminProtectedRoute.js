import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Spinner, Container, Alert } from 'react-bootstrap';

const AdminProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading, user } = useAuth();

  if (loading) {
    return (
      <Container className="d-flex justify-content-center align-items-center min-height-100vh">
        <div className="text-center">
          <Spinner animation="border" role="status" variant="danger">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
          <p className="mt-3 text-muted">Verifying admin access...</p>
        </div>
      </Container>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  if (user?.role !== 'admin') {
    return (
      <Container className="py-5">
        <Alert variant="danger" className="text-center">
          <div className="mb-3">
            <i className="fas fa-shield-alt fa-3x"></i>
          </div>
          <h4>Access Denied</h4>
          <p className="mb-3">
            You don't have permission to access this admin area. 
            This section is restricted to administrators only.
          </p>
          <div>
            <a href="/dashboard" className="btn btn-primary me-2">
              Go to User Dashboard
            </a>
            <a href="/admin/login" className="btn btn-outline-danger">
              Admin Login
            </a>
          </div>
        </Alert>
      </Container>
    );
  }

  return children;
};

export default AdminProtectedRoute;