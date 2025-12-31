import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Alert, Spinner, Badge, ProgressBar } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recentTasks, setRecentTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch recent tasks
      const tasksResponse = await axios.get('/api/tasks?limit=5');
      const tasks = tasksResponse.data.tasks;
      
      // Calculate stats
      const statsData = {
        total: tasks.length,
        pending: tasks.filter(task => task.status === 'pending').length,
        inProgress: tasks.filter(task => task.status === 'in-progress').length,
        completed: tasks.filter(task => task.status === 'completed').length,
        overdue: tasks.filter(task => 
          task.status !== 'completed' && new Date(task.dueDate) < new Date()
        ).length,
        priorities: {
          high: tasks.filter(task => task.priority === 'high').length,
          medium: tasks.filter(task => task.priority === 'medium').length,
          low: tasks.filter(task => task.priority === 'low').length
        }
      };

      setStats(statsData);
      setRecentTasks(tasks);
      setError(null);
    } catch (err) {
      console.error('Dashboard data fetch error:', err);
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'danger';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'secondary';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'secondary';
      case 'in-progress': return 'primary';
      case 'completed': return 'success';
      default: return 'secondary';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const isOverdue = (task) => {
    return task.status !== 'completed' && new Date(task.dueDate) < new Date();
  };

  if (loading) {
    return (
      <Container className="mt-4">
        <div className="text-center">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
        </div>
      </Container>
    );
  }

  return (
    <div className="bg-image-overlay">
      <Container className="mt-4">
        <Row className="mb-4">
          <Col>
          <h1 className="h2 mb-3">
            <i className="fas fa-tachometer-alt me-2"></i>
            Dashboard
          </h1>
          <p className="text-muted">
            Welcome back, <strong>{user?.username}</strong>! Here's your task overview.
          </p>
        </Col>
      </Row>

      {error && (
        <Alert variant="danger" className="mb-4">
          <i className="fas fa-exclamation-triangle me-2"></i>
          {error}
        </Alert>
      )}

      {stats && (
        <>
          {/* Statistics Cards */}
          <Row className="mb-4">
            <Col md={3} sm={6} className="mb-3">
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body className="text-center">
                  <div className="mb-2">
                    <i className="fas fa-tasks fa-2x text-primary"></i>
                  </div>
                  <h3 className="mb-0">{stats.total}</h3>
                  <p className="text-muted mb-0">Total Tasks</p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={3} sm={6} className="mb-3">
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body className="text-center">
                  <div className="mb-2">
                    <i className="fas fa-clock fa-2x text-warning"></i>
                  </div>
                  <h3 className="mb-0">{stats.pending}</h3>
                  <p className="text-muted mb-0">Pending</p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={3} sm={6} className="mb-3">
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body className="text-center">
                  <div className="mb-2">
                    <i className="fas fa-spinner fa-2x text-info"></i>
                  </div>
                  <h3 className="mb-0">{stats.inProgress}</h3>
                  <p className="text-muted mb-0">In Progress</p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={3} sm={6} className="mb-3">
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body className="text-center">
                  <div className="mb-2">
                    <i className="fas fa-check-circle fa-2x text-success"></i>
                  </div>
                  <h3 className="mb-0">{stats.completed}</h3>
                  <p className="text-muted mb-0">Completed</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Progress Overview */}
          <Row className="mb-4">
            <Col md={8}>
              <Card className="h-100 border-0 shadow-sm">
                <Card.Header className="bg-white">
                  <h5 className="mb-0">
                    <i className="fas fa-chart-line me-2"></i>
                    Progress Overview
                  </h5>
                </Card.Header>
                <Card.Body>
                  {stats.total > 0 ? (
                    <div>
                      <div className="mb-3">
                        <div className="d-flex justify-content-between mb-1">
                          <span>Completed Tasks</span>
                          <span>{((stats.completed / stats.total) * 100).toFixed(1)}%</span>
                        </div>
                        <ProgressBar 
                          variant="success" 
                          now={(stats.completed / stats.total) * 100} 
                        />
                      </div>
                      
                      <div className="mb-3">
                        <div className="d-flex justify-content-between mb-1">
                          <span>In Progress</span>
                          <span>{((stats.inProgress / stats.total) * 100).toFixed(1)}%</span>
                        </div>
                        <ProgressBar 
                          variant="info" 
                          now={(stats.inProgress / stats.total) * 100} 
                        />
                      </div>

                      <div>
                        <div className="d-flex justify-content-between mb-1">
                          <span>Pending</span>
                          <span>{((stats.pending / stats.total) * 100).toFixed(1)}%</span>
                        </div>
                        <ProgressBar 
                          variant="warning" 
                          now={(stats.pending / stats.total) * 100} 
                        />
                      </div>
                    </div>
                  ) : (
                    <p className="text-muted text-center">No tasks found</p>
                  )}
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="h-100 border-0 shadow-sm">
                <Card.Header className="bg-white">
                  <h5 className="mb-0">
                    <i className="fas fa-exclamation-triangle me-2"></i>
                    Alerts
                  </h5>
                </Card.Header>
                <Card.Body>
                  {stats.overdue > 0 && (
                    <Alert variant="danger" className="mb-2 py-2">
                      <small>
                        <i className="fas fa-exclamation-circle me-1"></i>
                        {stats.overdue} overdue task{stats.overdue !== 1 ? 's' : ''}
                      </small>
                    </Alert>
                  )}
                  
                  {stats.priorities.high > 0 && (
                    <Alert variant="warning" className="mb-2 py-2">
                      <small>
                        <i className="fas fa-flag me-1"></i>
                        {stats.priorities.high} high priority task{stats.priorities.high !== 1 ? 's' : ''}
                      </small>
                    </Alert>
                  )}

                  {stats.overdue === 0 && stats.priorities.high === 0 && (
                    <p className="text-muted text-center mb-0">
                      <i className="fas fa-check-circle me-1"></i>
                      All good!
                    </p>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Recent Tasks */}
          <Row>
            <Col>
              <Card className="border-0 shadow-sm">
                <Card.Header className="bg-white d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">
                    <i className="fas fa-list me-2"></i>
                    Recent Tasks
                  </h5>
                  <Link to="/tasks" className="btn btn-outline-primary btn-sm">
                    <i className="fas fa-eye me-1"></i>
                    View All
                  </Link>
                </Card.Header>
                <Card.Body className="p-0">
                  {recentTasks.length > 0 ? (
                    <div className="list-group list-group-flush">
                      {recentTasks.map((task) => (
                        <Link
                          key={task._id}
                          to={`/tasks/${task._id}`}
                          className="list-group-item list-group-item-action border-0"
                        >
                          <div className="d-flex justify-content-between align-items-start">
                            <div className="flex-grow-1">
                              <h6 className="mb-1">
                                {task.title}
                                {isOverdue(task) && (
                                  <Badge bg="danger" className="ms-2">
                                    Overdue
                                  </Badge>
                                )}
                              </h6>
                              <p className="text-muted mb-1 small text-truncate">
                                {task.description}
                              </p>
                              <small className="text-muted">
                                <i className="fas fa-calendar me-1"></i>
                                Due: {formatDate(task.dueDate)}
                              </small>
                            </div>
                            <div className="ms-3 text-end">
                              <Badge bg={getPriorityColor(task.priority)} className="mb-1">
                                {task.priority}
                              </Badge>
                              <br />
                              <Badge bg={getStatusColor(task.status)}>
                                {task.status}
                              </Badge>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-4">
                      <i className="fas fa-inbox fa-3x text-muted mb-3"></i>
                      <p className="text-muted">No tasks found</p>
                      <Link to="/tasks" className="btn btn-primary">
                        <i className="fas fa-plus me-1"></i>
                        Create Your First Task
                      </Link>
                    </div>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </>
      )}
    </Container>
    </div>
  );
};

export default Dashboard;