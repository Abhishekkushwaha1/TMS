import React from 'react';
import { Navbar, Nav, Container, Dropdown } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Header = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();

  const handleLogout = () => {
    logout();
  };

  const isActive = (path) => location.pathname === path;

  return (
    <Navbar bg="primary" variant="dark" expand="lg" className="shadow-sm">
      <Container>
        {/* Brand */}
        <Navbar.Brand as={Link} to="/" className="fw-bold">
          <i className="fas fa-tasks me-2"></i>
          Task Manager
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-lg-center">
            {!isAuthenticated ? (
              // Public Navigation
              <>
                <Nav.Link 
                  as={Link} 
                  to="/login" 
                  className={`${isActive('/login') ? 'active fw-bold' : ''}`}
                >
                  <i className="fas fa-sign-in-alt me-2"></i>
                  Login
                </Nav.Link>
                
                <Nav.Link 
                  as={Link} 
                  to="/admin/login" 
                  className={`text-warning ${isActive('/admin/login') ? 'active fw-bold' : ''}`}
                >
                  <i className="fas fa-shield-alt me-2"></i>
                  Admin Login
                </Nav.Link>
                
                <Nav.Link 
                  as={Link} 
                  to="/register" 
                  className={`${isActive('/register') ? 'active fw-bold' : ''}`}
                >
                  <i className="fas fa-user-plus me-2"></i>
                  Sign Up
                </Nav.Link>
              </>
            ) : (
              // Authenticated Navigation
              <>
                {user?.role === 'admin' ? (
                  // Admin Navigation
                  <>
                    <Nav.Link 
                      as={Link} 
                      to="/admin/dashboard" 
                      className={`${isActive('/admin/dashboard') ? 'active fw-bold' : ''}`}
                    >
                      <i className="fas fa-tachometer-alt me-2"></i>
                      Dashboard
                    </Nav.Link>
                    
                    <Nav.Link 
                      as={Link} 
                      to="/users" 
                      className={`${isActive('/users') ? 'active fw-bold' : ''}`}
                    >
                      <i className="fas fa-users me-2"></i>
                      Users
                    </Nav.Link>
                    
                    <Nav.Link href="#">
                      <i className="fas fa-chart-bar me-2"></i>
                      Analytics
                    </Nav.Link>
                  </>
                ) : (
                  // User Navigation
                  <>
                    <Nav.Link 
                      as={Link} 
                      to="/dashboard" 
                      className={`${isActive('/dashboard') ? 'active fw-bold' : ''}`}
                    >
                      <i className="fas fa-tachometer-alt me-2"></i>
                      Dashboard
                    </Nav.Link>
                    
                    <Nav.Link 
                      as={Link} 
                      to="/tasks" 
                      className={`${isActive('/tasks') ? 'active fw-bold' : ''}`}
                    >
                      <i className="fas fa-tasks me-2"></i>
                      My Tasks
                    </Nav.Link>
                  </>
                )}
                
                {/* User Profile Dropdown */}
                <Dropdown align="end" className="ms-2">
                  <Dropdown.Toggle 
                    variant="outline-light" 
                    id="user-dropdown"
                    className="border-0"
                  >
                    <i className="fas fa-user-circle me-2"></i>
                    {user?.name || user?.email}
                  </Dropdown.Toggle>
                  
                  <Dropdown.Menu>
                    <Dropdown.Header>
                      <strong>{user?.name || 'User'}</strong>
                      <br />
                      <small className="text-muted">{user?.email}</small>
                      <br />
                      <span className="badge bg-primary mt-1">{user?.role}</span>
                    </Dropdown.Header>
                    
                    <Dropdown.Divider />
                    
                    <Dropdown.Item href="#">
                      <i className="fas fa-user-cog me-2"></i>
                      Profile
                    </Dropdown.Item>
                    
                    <Dropdown.Item href="#">
                      <i className="fas fa-cog me-2"></i>
                      Settings
                    </Dropdown.Item>
                    
                    <Dropdown.Item href="#">
                      <i className="fas fa-question-circle me-2"></i>
                      Help
                    </Dropdown.Item>
                    
                    <Dropdown.Divider />
                    
                    <Dropdown.Item onClick={handleLogout} className="text-danger">
                      <i className="fas fa-sign-out-alt me-2"></i>
                      Logout
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;