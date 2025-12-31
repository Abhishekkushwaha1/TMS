import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Header from '../components/Header';

const AdminLogin = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const { login, isAuthenticated, error, clearError, user } = useAuth();
  const navigate = useNavigate();

  // Redirect if already logged in as admin
  useEffect(() => {
    if (isAuthenticated && user?.role === 'admin') {
      navigate('/admin/dashboard');
    } else if (isAuthenticated && user?.role !== 'admin') {
      navigate('/dashboard');
    }
  }, [isAuthenticated, user, navigate]);

  // Clear error when component unmounts
  useEffect(() => {
    return () => {
      clearError();
    };
  }, [clearError]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (error) {
      clearError();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const result = await login(formData);
    
    if (result.success) {
      // Let the useEffect handle navigation based on user role
    }
    
    setIsLoading(false);
  };

  return (
    <>
      <Header />
      <Container className="min-height-100vh d-flex align-items-center py-5">
        <Row className="w-100 justify-content-center">
          <Col xs={12} sm={8} md={6} lg={4}>
            <Card className="shadow border-danger">
              <Card.Header className="bg-danger text-white text-center">
                <i className="fas fa-shield-alt fa-2x mb-2"></i>
                <h4 className="mb-0">Admin Access</h4>
              </Card.Header>
              <Card.Body className="p-4">
                <div className="text-center mb-4">
                  <h2 className="h5 mb-0 text-danger">Administrator Login</h2>
                  <p className="text-muted">Restricted Access Only</p>
                </div>

                {error && (
                  <Alert variant="danger" className="mb-3">
                    <i className="fas fa-exclamation-triangle me-2"></i>
                    {error}
                  </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label className="text-danger fw-bold">
                      <i className="fas fa-envelope me-1"></i>
                      Admin Email
                    </Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter admin email"
                      required
                      autoComplete="email"
                      className="border-danger"
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className="text-danger fw-bold">
                      <i className="fas fa-lock me-1"></i>
                      Admin Password
                    </Form.Label>
                    <Form.Control
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter admin password"
                      required
                      autoComplete="current-password"
                      className="border-danger"
                    />
                  </Form.Group>

                  <Button
                    type="submit"
                    variant="danger"
                    size="lg"
                    className="w-100 mb-3"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Spinner
                          as="span"
                          animation="border"
                          size="sm"
                          role="status"
                          aria-hidden="true"
                          className="me-2"
                        />
                        Authenticating...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-sign-in-alt me-2"></i>
                        Admin Sign In
                      </>
                    )}
                  </Button>
                </Form>

                <hr className="my-4" />

                <div className="text-center">
                  <p className="mb-0">
                    <small className="text-muted">
                      <Link to="/login" className="text-decoration-none">
                        <i className="fas fa-user me-1"></i>
                        User Login Instead
                      </Link>
                    </small>
                  </p>
                </div>
              </Card.Body>
            </Card>

            {/* Admin Demo credentials */}
            <Card className="mt-3 bg-danger bg-opacity-10">
              <Card.Body className="p-3">
                <h6 className="mb-2 text-danger">
                  <i className="fas fa-info-circle me-1"></i>
                  Admin Demo Credentials
                </h6>
                <small className="text-danger d-block fw-bold">
                  <strong>Admin:</strong> admin@demo.com / password123
                </small>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default AdminLogin;