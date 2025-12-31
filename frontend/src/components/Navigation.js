import React from 'react';
import { Navbar, Nav, Container, Dropdown } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Navigation = () => {
  const { user, logout, isAuthenticated } = useAuth();

  const handleLogout = () => {
    logout();
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
      <Container>
        <Navbar.Brand as={Link} to="/dashboard">
          <i className="fas fa-tasks me-2"></i>
          Task Manager
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/dashboard">
              <i className="fas fa-tachometer-alt me-1"></i>
              Dashboard
            </Nav.Link>
            
            <Nav.Link as={Link} to="/tasks">
              <i className="fas fa-list me-1"></i>
              Tasks
            </Nav.Link>
            
            {user?.role === 'admin' && (
              <Nav.Link as={Link} to="/users">
                <i className="fas fa-users me-1"></i>
                Users
              </Nav.Link>
            )}
          </Nav>
          
          <Nav>
            <Dropdown align="end">
              <Dropdown.Toggle variant="outline-light" id="user-dropdown">
                <i className="fas fa-user me-1"></i>
                {user?.username}
                {user?.role === 'admin' && (
                  <span className="badge bg-warning text-dark ms-2">Admin</span>
                )}
              </Dropdown.Toggle>
              
              <Dropdown.Menu>
                <Dropdown.Item>
                  <i className="fas fa-envelope me-2"></i>
                  {user?.email}
                </Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item as={Link} to="/profile">
                  <i className="fas fa-user-cog me-2"></i>
                  Profile
                </Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item onClick={handleLogout}>
                  <i className="fas fa-sign-out-alt me-2"></i>
                  Logout
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;