import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Table, Button, Alert } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import Header from '../components/Header';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0
  });
  const [recentUsers, setRecentUsers] = useState([]);
  const [systemHealth, setSystemHealth] = useState('good');

  useEffect(() => {
    // Simulate loading admin data
    setStats({
      totalUsers: 45,
      totalTasks: 128,
      completedTasks: 89,
      pendingTasks: 39
    });

    setRecentUsers([
      { id: 1, name: 'John Doe', email: 'john@demo.com', role: 'user', status: 'active', joinDate: '2024-12-25' },
      { id: 2, name: 'Jane Smith', email: 'jane@demo.com', role: 'user', status: 'active', joinDate: '2024-12-24' },
      { id: 3, name: 'Bob Wilson', email: 'bob@demo.com', role: 'user', status: 'inactive', joinDate: '2024-12-23' },
    ]);
  }, []);

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      <Header />
      <Container fluid className="py-4">
        {/* Admin Header */}
        <Row className="mb-4">
          <Col>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1 className="h2 text-danger">
                <i className="fas fa-shield-alt me-2"></i>
                Admin Dashboard
              </h1>
              <p className="text-muted">
                Welcome back, <strong>{user?.name || user?.email}</strong>
              </p>
            </div>
            <div>
              <Button variant="outline-danger" onClick={handleLogout} className="me-2">
                <i className="fas fa-sign-out-alt me-1"></i>
                Logout
              </Button>
              <Badge bg="danger" className="fs-6">Administrator</Badge>
            </div>
          </div>
        </Col>
      </Row>

      {/* System Alert */}
      <Row className="mb-4">
        <Col>
          <Alert variant="info" className="border-start border-primary border-4">
            <i className="fas fa-info-circle me-2"></i>
            <strong>System Status:</strong> All services running normally. Last backup completed successfully.
          </Alert>
        </Col>
      </Row>

      {/* Stats Cards */}
      <Row className="mb-4">
        <Col md={3} className="mb-3">
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="text-center">
              <div className="text-primary mb-2">
                <i className="fas fa-users fa-2x"></i>
              </div>
              <h3 className="mb-1">{stats.totalUsers}</h3>
              <p className="text-muted mb-0">Total Users</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="text-center">
              <div className="text-info mb-2">
                <i className="fas fa-tasks fa-2x"></i>
              </div>
              <h3 className="mb-1">{stats.totalTasks}</h3>
              <p className="text-muted mb-0">Total Tasks</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="text-center">
              <div className="text-success mb-2">
                <i className="fas fa-check-circle fa-2x"></i>
              </div>
              <h3 className="mb-1">{stats.completedTasks}</h3>
              <p className="text-muted mb-0">Completed</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="text-center">
              <div className="text-warning mb-2">
                <i className="fas fa-clock fa-2x"></i>
              </div>
              <h3 className="mb-1">{stats.pendingTasks}</h3>
              <p className="text-muted mb-0">Pending</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Main Content */}
      <Row>
        <Col lg={8} className="mb-4">
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom">
              <h5 className="mb-0">
                <i className="fas fa-users me-2"></i>
                Recent Users
              </h5>
            </Card.Header>
            <Card.Body className="p-0">
              <Table responsive className="mb-0">
                <thead className="bg-light">
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Join Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentUsers.map(user => (
                    <tr key={user.id}>
                      <td>
                        <div className="d-flex align-items-center">
                          <div className="avatar-sm bg-primary rounded-circle d-flex align-items-center justify-content-center me-2">
                            <i className="fas fa-user text-white"></i>
                          </div>
                          {user.name}
                        </div>
                      </td>
                      <td>{user.email}</td>
                      <td>
                        <Badge bg={user.role === 'admin' ? 'danger' : 'primary'}>
                          {user.role}
                        </Badge>
                      </td>
                      <td>
                        <Badge bg={user.status === 'active' ? 'success' : 'secondary'}>
                          {user.status}
                        </Badge>
                      </td>
                      <td>{user.joinDate}</td>
                      <td>
                        <Button size="sm" variant="outline-primary" className="me-1">
                          <i className="fas fa-edit"></i>
                        </Button>
                        <Button size="sm" variant="outline-danger">
                          <i className="fas fa-trash"></i>
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
            <Card.Footer className="bg-white">
              <Link to="/users" className="btn btn-primary">
                <i className="fas fa-users me-1"></i>
                Manage All Users
              </Link>
            </Card.Footer>
          </Card>
        </Col>

        <Col lg={4} className="mb-4">
          <Card className="border-0 shadow-sm mb-3">
            <Card.Header className="bg-white border-bottom">
              <h5 className="mb-0">
                <i className="fas fa-cogs me-2"></i>
                Quick Actions
              </h5>
            </Card.Header>
            <Card.Body>
              <div className="d-grid gap-2">
                <Link to="/users" className="btn btn-outline-primary">
                  <i className="fas fa-users me-2"></i>
                  Manage Users
                </Link>
                <Button variant="outline-info">
                  <i className="fas fa-chart-bar me-2"></i>
                  View Reports
                </Button>
                <Button variant="outline-warning">
                  <i className="fas fa-cog me-2"></i>
                  System Settings
                </Button>
                <Button variant="outline-success">
                  <i className="fas fa-download me-2"></i>
                  Export Data
                </Button>
              </div>
            </Card.Body>
          </Card>

          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom">
              <h5 className="mb-0">
                <i className="fas fa-heartbeat me-2"></i>
                System Health
              </h5>
            </Card.Header>
            <Card.Body>
              <div className="text-center">
                <div className="text-success mb-3">
                  <i className="fas fa-check-circle fa-3x"></i>
                </div>
                <h6 className="text-success">All Systems Operational</h6>
                <p className="text-muted small mb-0">
                  Last checked: {new Date().toLocaleString()}
                </p>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
    </>
  );
};

export default AdminDashboard;