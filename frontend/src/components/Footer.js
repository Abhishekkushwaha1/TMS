import React from 'react';
import { Container, Row, Col, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-light py-4 mt-auto" style={{ position: 'sticky', top: '100vh' }}>
      <Container>
        <Row className="g-4">
          {/* Brand Section */}
          <Col lg={3} md={6}>
            <div className="d-flex align-items-center mb-3">
              <i className="fas fa-tasks me-2 text-primary fa-lg"></i>
              <span className="fw-bold h5 mb-0">Task Manager</span>
            </div>
            <p className="text-muted small mb-3">
              Efficiently manage your tasks and boost productivity with our comprehensive task management system.
            </p>
            <div className="d-flex">
              <a href="#" className="text-light me-3 text-decoration-none">
                <i className="fab fa-facebook-f fa-lg"></i>
              </a>
              <a href="#" className="text-light me-3 text-decoration-none">
                <i className="fab fa-twitter fa-lg"></i>
              </a>
              <a href="#" className="text-light me-3 text-decoration-none">
                <i className="fab fa-linkedin-in fa-lg"></i>
              </a>
              <a href="#" className="text-light text-decoration-none">
                <i className="fab fa-github fa-lg"></i>
              </a>
            </div>
          </Col>

          {/* Quick Links */}
          <Col lg={2} md={6}>
            <h6 className="text-primary mb-3">Quick Links</h6>
            <Nav className="flex-column">
              <Nav.Link as={Link} to="/dashboard" className="text-light p-0 mb-2 small">
                <i className="fas fa-tachometer-alt me-2"></i>Dashboard
              </Nav.Link>
              <Nav.Link as={Link} to="/tasks" className="text-light p-0 mb-2 small">
                <i className="fas fa-tasks me-2"></i>My Tasks
              </Nav.Link>
              <Nav.Link as={Link} to="/register" className="text-light p-0 mb-2 small">
                <i className="fas fa-user-plus me-2"></i>Sign Up
              </Nav.Link>
              <Nav.Link as={Link} to="/login" className="text-light p-0 mb-2 small">
                <i className="fas fa-sign-in-alt me-2"></i>Login
              </Nav.Link>
            </Nav>
          </Col>

          {/* Admin Section */}
          <Col lg={2} md={6}>
            <h6 className="text-danger mb-3">Admin</h6>
            <Nav className="flex-column">
              <Nav.Link as={Link} to="/admin/login" className="text-light p-0 mb-2 small">
                <i className="fas fa-shield-alt me-2"></i>Admin Login
              </Nav.Link>
              <Nav.Link as={Link} to="/admin/dashboard" className="text-light p-0 mb-2 small">
                <i className="fas fa-cog me-2"></i>Admin Panel
              </Nav.Link>
              <Nav.Link as={Link} to="/users" className="text-light p-0 mb-2 small">
                <i className="fas fa-users me-2"></i>User Management
              </Nav.Link>
              <Nav.Link href="#" className="text-light p-0 mb-2 small">
                <i className="fas fa-chart-bar me-2"></i>Analytics
              </Nav.Link>
            </Nav>
          </Col>

          {/* Support */}
          <Col lg={2} md={6}>
            <h6 className="text-success mb-3">Support</h6>
            <Nav className="flex-column">
              <Nav.Link href="#" className="text-light p-0 mb-2 small">
                <i className="fas fa-question-circle me-2"></i>Help Center
              </Nav.Link>
              <Nav.Link href="#" className="text-light p-0 mb-2 small">
                <i className="fas fa-file-alt me-2"></i>Documentation
              </Nav.Link>
              <Nav.Link href="#" className="text-light p-0 mb-2 small">
                <i className="fas fa-envelope me-2"></i>Contact Us
              </Nav.Link>
              <Nav.Link href="#" className="text-light p-0 mb-2 small">
                <i className="fas fa-bug me-2"></i>Report Issue
              </Nav.Link>
            </Nav>
          </Col>

          {/* Contact Info */}
          <Col lg={3} md={12}>
            <h6 className="text-info mb-3">Contact Info</h6>
            <div className="text-muted small">
              <div className="d-flex align-items-center mb-2">
                <i className="fas fa-map-marker-alt me-2 text-info"></i>
                <span>123 Task Street, Productivity City</span>
              </div>
              <div className="d-flex align-items-center mb-2">
                <i className="fas fa-phone me-2 text-info"></i>
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="d-flex align-items-center mb-2">
                <i className="fas fa-envelope me-2 text-info"></i>
                <span>support@taskmanager.com</span>
              </div>
              <div className="d-flex align-items-center">
                <i className="fas fa-clock me-2 text-info"></i>
                <span>24/7 Support Available</span>
              </div>
            </div>
          </Col>
        </Row>
        
        <hr className="my-4 border-secondary" />
        
        {/* Bottom Bar */}
        <Row className="align-items-center">
          <Col md={6}>
            <small className="text-muted">
              © {currentYear} Task Manager System. All rights reserved.
            </small>
          </Col>
          <Col md={6} className="text-md-end">
            <Nav className="justify-content-md-end">
              <Nav.Link href="#" className="text-muted p-0 me-3 small text-decoration-none">
                Privacy Policy
              </Nav.Link>
              <Nav.Link href="#" className="text-muted p-0 me-3 small text-decoration-none">
                Terms of Service
              </Nav.Link>
              <Nav.Link href="#" className="text-muted p-0 small text-decoration-none">
                Cookie Policy
              </Nav.Link>
            </Nav>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;