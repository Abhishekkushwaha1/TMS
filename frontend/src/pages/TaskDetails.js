import React, { useState, useEffect } from 'react';
import { 
  Container, Row, Col, Card, Button, Form, Modal, 
  Alert, Spinner, Badge, ButtonGroup 
} from 'react-bootstrap';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';

const TaskDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Edit modal states
  const [showEditModal, setShowEditModal] = useState(false);
  const [editLoading, setEditLoading] = useState(false);
  const [editTask, setEditTask] = useState({});
  
  // Delete confirmation
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Users for assignment (admin only)
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchTask();
    if (user?.role === 'admin') {
      fetchUsers();
    }
  }, [id, user]);

  const fetchTask = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/tasks/${id}`);
      setTask(response.data);
      setEditTask(response.data);
      setError(null);
    } catch (err) {
      console.error('Fetch task error:', err);
      if (err.response?.status === 404) {
        setError('Task not found');
      } else if (err.response?.status === 403) {
        setError('You do not have permission to view this task');
      } else {
        setError('Failed to load task details');
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await axios.get('/api/users/search/query?q=');
      setUsers(response.data);
    } catch (err) {
      console.error('Fetch users error:', err);
    }
  };

  const handleStatusChange = async (newStatus) => {
    try {
      await axios.patch(`/api/tasks/${id}/status`, { status: newStatus });
      fetchTask(); // Refresh task data
    } catch (err) {
      console.error('Status update error:', err);
      setError('Failed to update task status');
    }
  };

  const handleEditTask = async (e) => {
    e.preventDefault();
    try {
      setEditLoading(true);
      
      const updateData = {
        title: editTask.title,
        description: editTask.description,
        dueDate: editTask.dueDate,
        priority: editTask.priority,
        status: editTask.status
      };

      // Only include assignedTo if user is admin
      if (user?.role === 'admin') {
        updateData.assignedTo = editTask.assignedTo._id || editTask.assignedTo;
      }

      await axios.put(`/api/tasks/${id}`, updateData);
      
      setShowEditModal(false);
      fetchTask(); // Refresh task data
    } catch (err) {
      console.error('Update task error:', err);
      setError('Failed to update task');
    } finally {
      setEditLoading(false);
    }
  };

  const handleDeleteTask = async () => {
    try {
      setDeleteLoading(true);
      await axios.delete(`/api/tasks/${id}`);
      navigate('/tasks');
    } catch (err) {
      console.error('Delete task error:', err);
      setError('Failed to delete task');
      setDeleteLoading(false);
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
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const isOverdue = (task) => {
    return task?.status !== 'completed' && new Date(task?.dueDate) < new Date();
  };

  const canEdit = () => {
    if (!task || !user) return false;
    return user.role === 'admin' || 
           task.assignedTo._id === user._id || 
           task.createdBy._id === user._id;
  };

  const canDelete = () => {
    if (!task || !user) return false;
    return user.role === 'admin' || task.createdBy._id === user._id;
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  if (loading) {
    return (
      <Container className="mt-4">
        <div className="text-center py-5">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
        </div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-4">
        <Alert variant="danger" className="text-center">
          <i className="fas fa-exclamation-triangle fa-2x mb-3"></i>
          <h4>{error}</h4>
          <Link to="/tasks" className="btn btn-primary">
            <i className="fas fa-arrow-left me-1"></i>
            Back to Tasks
          </Link>
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      {/* Header */}
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <Link to="/tasks" className="text-decoration-none text-muted mb-2 d-inline-block">
                <i className="fas fa-arrow-left me-1"></i>
                Back to Tasks
              </Link>
              <h1 className="h2 mb-2">{task.title}</h1>
              <div className="mb-2">
                <Badge bg={getPriorityColor(task.priority)} className="me-2">
                  <i className="fas fa-flag me-1"></i>
                  {task.priority} Priority
                </Badge>
                <Badge bg={getStatusColor(task.status)}>
                  {task.status}
                </Badge>
                {isOverdue(task) && (
                  <Badge bg="danger" className="ms-2">
                    <i className="fas fa-exclamation-triangle me-1"></i>
                    Overdue
                  </Badge>
                )}
              </div>
            </div>
            
            <div className="d-flex gap-2">
              {canEdit() && (
                <>
                  <ButtonGroup>
                    <Button
                      variant="outline-secondary"
                      size="sm"
                      onClick={() => handleStatusChange('pending')}
                      disabled={task.status === 'pending'}
                    >
                      <i className="fas fa-clock me-1"></i>
                      Pending
                    </Button>
                    <Button
                      variant="outline-primary"
                      size="sm"
                      onClick={() => handleStatusChange('in-progress')}
                      disabled={task.status === 'in-progress'}
                    >
                      <i className="fas fa-spinner me-1"></i>
                      In Progress
                    </Button>
                    <Button
                      variant="outline-success"
                      size="sm"
                      onClick={() => handleStatusChange('completed')}
                      disabled={task.status === 'completed'}
                    >
                      <i className="fas fa-check me-1"></i>
                      Completed
                    </Button>
                  </ButtonGroup>

                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setShowEditModal(true)}
                  >
                    <i className="fas fa-edit me-1"></i>
                    Edit
                  </Button>
                </>
              )}

              {canDelete() && (
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={() => setShowDeleteModal(true)}
                >
                  <i className="fas fa-trash me-1"></i>
                  Delete
                </Button>
              )}
            </div>
          </div>
        </Col>
      </Row>

      {error && (
        <Alert variant="danger" className="mb-4">
          <i className="fas fa-exclamation-triangle me-2"></i>
          {error}
        </Alert>
      )}

      <Row>
        {/* Main Content */}
        <Col lg={8}>
          <Card className={`mb-4 priority-${task.priority}`}>
            <Card.Header>
              <h5 className="mb-0">
                <i className="fas fa-info-circle me-2"></i>
                Description
              </h5>
            </Card.Header>
            <Card.Body>
              <p className="mb-0" style={{ whiteSpace: 'pre-wrap' }}>
                {task.description}
              </p>
            </Card.Body>
          </Card>
        </Col>

        {/* Sidebar */}
        <Col lg={4}>
          {/* Task Information */}
          <Card className="mb-4">
            <Card.Header>
              <h5 className="mb-0">
                <i className="fas fa-clipboard-list me-2"></i>
                Task Information
              </h5>
            </Card.Header>
            <Card.Body>
              <div className="row g-2">
                <div className="col-4 text-muted small">Status:</div>
                <div className="col-8">
                  <Badge bg={getStatusColor(task.status)}>
                    {task.status}
                  </Badge>
                </div>

                <div className="col-4 text-muted small">Priority:</div>
                <div className="col-8">
                  <Badge bg={getPriorityColor(task.priority)}>
                    {task.priority}
                  </Badge>
                </div>

                <div className="col-4 text-muted small">Due Date:</div>
                <div className="col-8">
                  <span className={isOverdue(task) ? 'text-danger fw-bold' : ''}>
                    {formatDate(task.dueDate)}
                  </span>
                </div>

                <div className="col-4 text-muted small">Assigned:</div>
                <div className="col-8">
                  <i className="fas fa-user me-1"></i>
                  {task.assignedTo.username}
                  <br />
                  <small className="text-muted">{task.assignedTo.email}</small>
                </div>

                <div className="col-4 text-muted small">Created by:</div>
                <div className="col-8">
                  <i className="fas fa-user-plus me-1"></i>
                  {task.createdBy.username}
                  <br />
                  <small className="text-muted">{task.createdBy.email}</small>
                </div>

                <div className="col-4 text-muted small">Created:</div>
                <div className="col-8">
                  <small>{formatDateTime(task.createdAt)}</small>
                </div>

                <div className="col-4 text-muted small">Updated:</div>
                <div className="col-8">
                  <small>{formatDateTime(task.updatedAt)}</small>
                </div>

                {task.completedAt && (
                  <>
                    <div className="col-4 text-muted small">Completed:</div>
                    <div className="col-8">
                      <small className="text-success">
                        {formatDateTime(task.completedAt)}
                      </small>
                    </div>
                  </>
                )}
              </div>
            </Card.Body>
          </Card>

          {/* Quick Actions */}
          <Card>
            <Card.Header>
              <h5 className="mb-0">
                <i className="fas fa-bolt me-2"></i>
                Quick Actions
              </h5>
            </Card.Header>
            <Card.Body>
              <div className="d-grid gap-2">
                {canEdit() && (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setShowEditModal(true)}
                  >
                    <i className="fas fa-edit me-1"></i>
                    Edit Task
                  </Button>
                )}
                
                <Button
                  variant="outline-secondary"
                  size="sm"
                  onClick={() => navigate('/tasks')}
                >
                  <i className="fas fa-list me-1"></i>
                  View All Tasks
                </Button>

                {canDelete() && (
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => setShowDeleteModal(true)}
                  >
                    <i className="fas fa-trash me-1"></i>
                    Delete Task
                  </Button>
                )}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Edit Task Modal */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            <i className="fas fa-edit me-2"></i>
            Edit Task
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleEditTask}>
          <Modal.Body>
            <Row>
              <Col md={6} className="mb-3">
                <Form.Group>
                  <Form.Label>Title *</Form.Label>
                  <Form.Control
                    type="text"
                    value={editTask.title || ''}
                    onChange={(e) => setEditTask(prev => ({ ...prev, title: e.target.value }))}
                    required
                  />
                </Form.Group>
              </Col>
              
              <Col md={6} className="mb-3">
                <Form.Group>
                  <Form.Label>Due Date *</Form.Label>
                  <Form.Control
                    type="date"
                    value={editTask.dueDate ? editTask.dueDate.split('T')[0] : ''}
                    onChange={(e) => setEditTask(prev => ({ ...prev, dueDate: e.target.value }))}
                    required
                    min={getTomorrowDate()}
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Description *</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                value={editTask.description || ''}
                onChange={(e) => setEditTask(prev => ({ ...prev, description: e.target.value }))}
                required
              />
            </Form.Group>

            <Row>
              <Col md={4} className="mb-3">
                <Form.Group>
                  <Form.Label>Priority</Form.Label>
                  <Form.Select
                    value={editTask.priority || 'medium'}
                    onChange={(e) => setEditTask(prev => ({ ...prev, priority: e.target.value }))}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={4} className="mb-3">
                <Form.Group>
                  <Form.Label>Status</Form.Label>
                  <Form.Select
                    value={editTask.status || 'pending'}
                    onChange={(e) => setEditTask(prev => ({ ...prev, status: e.target.value }))}
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              {user?.role === 'admin' && (
                <Col md={4} className="mb-3">
                  <Form.Group>
                    <Form.Label>Assign To</Form.Label>
                    <Form.Select
                      value={editTask.assignedTo?._id || editTask.assignedTo || ''}
                      onChange={(e) => setEditTask(prev => ({ 
                        ...prev, 
                        assignedTo: { ...prev.assignedTo, _id: e.target.value }
                      }))}
                    >
                      {users.map(user => (
                        <option key={user._id} value={user._id}>
                          {user.username} ({user.email})
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                </Col>
              )}
            </Row>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowEditModal(false)}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              variant="primary" 
              disabled={editLoading}
            >
              {editLoading ? (
                <>
                  <Spinner animation="border" size="sm" className="me-2" />
                  Updating...
                </>
              ) : (
                <>
                  <i className="fas fa-save me-1"></i>
                  Save Changes
                </>
              )}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title className="text-danger">
            <i className="fas fa-trash me-2"></i>
            Confirm Delete
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="text-center">
            <i className="fas fa-exclamation-triangle fa-3x text-warning mb-3"></i>
            <h5>Are you sure you want to delete this task?</h5>
            <p className="text-muted">
              This action cannot be undone. The task "{task.title}" will be permanently deleted.
            </p>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button 
            variant="danger" 
            onClick={handleDeleteTask}
            disabled={deleteLoading}
          >
            {deleteLoading ? (
              <>
                <Spinner animation="border" size="sm" className="me-2" />
                Deleting...
              </>
            ) : (
              <>
                <i className="fas fa-trash me-1"></i>
                Delete Task
              </>
            )}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default TaskDetails;