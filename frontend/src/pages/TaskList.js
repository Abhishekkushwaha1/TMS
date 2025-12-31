import React, { useState, useEffect } from 'react';
import { 
  Container, Row, Col, Card, Button, Form, Modal, 
  Alert, Spinner, Badge, Pagination, InputGroup,
  Dropdown, ButtonGroup 
} from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';

const TaskList = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filter states
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    status: '',
    priority: '',
    search: ''
  });

  // Create task modal
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);
  const [users, setUsers] = useState([]);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    dueDate: '',
    priority: 'medium',
    assignedTo: ''
  });

  useEffect(() => {
    fetchTasks();
  }, [filters]);

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchUsers();
    }
  }, [user]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams();
      
      Object.keys(filters).forEach(key => {
        if (filters[key]) {
          queryParams.append(key, filters[key]);
        }
      });

      const response = await axios.get(`/api/tasks?${queryParams}`);
      setTasks(response.data.tasks);
      setPagination(response.data.pagination);
      setError(null);
    } catch (err) {
      console.error('Fetch tasks error:', err);
      setError('Failed to load tasks');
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

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
      page: key !== 'page' ? 1 : value // Reset to page 1 when changing filters
    }));
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      setCreateLoading(true);
      
      const taskData = {
        ...newTask,
        assignedTo: newTask.assignedTo || user._id
      };

      await axios.post('/api/tasks', taskData);
      
      setShowCreateModal(false);
      setNewTask({
        title: '',
        description: '',
        dueDate: '',
        priority: 'medium',
        assignedTo: ''
      });
      
      fetchTasks(); // Refresh tasks
    } catch (err) {
      console.error('Create task error:', err);
      setError('Failed to create task');
    } finally {
      setCreateLoading(false);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await axios.patch(`/api/tasks/${taskId}/status`, { status: newStatus });
      fetchTasks(); // Refresh tasks
    } catch (err) {
      console.error('Status update error:', err);
      setError('Failed to update task status');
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

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const renderPagination = () => {
    const items = [];
    const { currentPage, totalPages, hasPrevPage, hasNextPage } = pagination;

    // Previous button
    items.push(
      <Pagination.Prev
        key="prev"
        disabled={!hasPrevPage}
        onClick={() => handleFilterChange('page', currentPage - 1)}
      />
    );

    // Page numbers
    const startPage = Math.max(1, currentPage - 2);
    const endPage = Math.min(totalPages, currentPage + 2);

    if (startPage > 1) {
      items.push(<Pagination.Item key={1} onClick={() => handleFilterChange('page', 1)}>1</Pagination.Item>);
      if (startPage > 2) {
        items.push(<Pagination.Ellipsis key="start-ellipsis" />);
      }
    }

    for (let page = startPage; page <= endPage; page++) {
      items.push(
        <Pagination.Item
          key={page}
          active={page === currentPage}
          onClick={() => handleFilterChange('page', page)}
        >
          {page}
        </Pagination.Item>
      );
    }

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        items.push(<Pagination.Ellipsis key="end-ellipsis" />);
      }
      items.push(
        <Pagination.Item key={totalPages} onClick={() => handleFilterChange('page', totalPages)}>
          {totalPages}
        </Pagination.Item>
      );
    }

    // Next button
    items.push(
      <Pagination.Next
        key="next"
        disabled={!hasNextPage}
        onClick={() => handleFilterChange('page', currentPage + 1)}
      />
    );

    return <Pagination className="justify-content-center">{items}</Pagination>;
  };

  return (
    <Container className="mt-4">
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1 className="h2 mb-2">
                <i className="fas fa-list me-2"></i>
                Tasks
              </h1>
              {pagination.totalTasks !== undefined && (
                <p className="text-muted mb-0">
                  {pagination.totalTasks} task{pagination.totalTasks !== 1 ? 's' : ''} found
                </p>
              )}
            </div>
            <Button
              variant="primary"
              onClick={() => setShowCreateModal(true)}
            >
              <i className="fas fa-plus me-1"></i>
              Create Task
            </Button>
          </div>
        </Col>
      </Row>

      {/* Filters */}
      <Card className="mb-4 border-0 shadow-sm">
        <Card.Body>
          <Row>
            <Col lg={4} md={6} className="mb-2">
              <InputGroup>
                <InputGroup.Text>
                  <i className="fas fa-search"></i>
                </InputGroup.Text>
                <Form.Control
                  type="text"
                  placeholder="Search tasks..."
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                />
              </InputGroup>
            </Col>
            
            <Col lg={2} md={3} className="mb-2">
              <Form.Select
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
              >
                <option value="">All Status</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </Form.Select>
            </Col>
            
            <Col lg={2} md={3} className="mb-2">
              <Form.Select
                value={filters.priority}
                onChange={(e) => handleFilterChange('priority', e.target.value)}
              >
                <option value="">All Priority</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </Form.Select>
            </Col>

            <Col lg={2} md={6} className="mb-2">
              <Form.Select
                value={filters.limit}
                onChange={(e) => handleFilterChange('limit', parseInt(e.target.value))}
              >
                <option value={5}>5 per page</option>
                <option value={10}>10 per page</option>
                <option value={20}>20 per page</option>
                <option value={50}>50 per page</option>
              </Form.Select>
            </Col>

            <Col lg={2} md={6} className="mb-2">
              <Button
                variant="outline-secondary"
                onClick={() => {
                  setFilters({
                    page: 1,
                    limit: 10,
                    status: '',
                    priority: '',
                    search: ''
                  });
                }}
                className="w-100"
              >
                <i className="fas fa-times me-1"></i>
                Clear
              </Button>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {error && (
        <Alert variant="danger" className="mb-4">
          <i className="fas fa-exclamation-triangle me-2"></i>
          {error}
        </Alert>
      )}

      {/* Tasks List */}
      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
        </div>
      ) : tasks.length > 0 ? (
        <>
          <Row>
            {tasks.map((task) => (
              <Col lg={6} className="mb-3" key={task._id}>
                <Card 
                  className={`task-card h-100 ${
                    isOverdue(task) ? 'border-danger' : ''
                  } priority-${task.priority}`}
                >
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h5 className="card-title mb-0">
                        <Link 
                          to={`/tasks/${task._id}`} 
                          className="text-decoration-none"
                        >
                          {task.title}
                        </Link>
                      </h5>
                      <Dropdown>
                        <Dropdown.Toggle 
                          variant="outline-secondary" 
                          size="sm"
                          id={`dropdown-${task._id}`}
                        >
                          <i className="fas fa-ellipsis-v"></i>
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item 
                            onClick={() => handleStatusChange(task._id, 'pending')}
                            disabled={task.status === 'pending'}
                          >
                            <i className="fas fa-clock me-2"></i>
                            Mark Pending
                          </Dropdown.Item>
                          <Dropdown.Item 
                            onClick={() => handleStatusChange(task._id, 'in-progress')}
                            disabled={task.status === 'in-progress'}
                          >
                            <i className="fas fa-spinner me-2"></i>
                            Mark In Progress
                          </Dropdown.Item>
                          <Dropdown.Item 
                            onClick={() => handleStatusChange(task._id, 'completed')}
                            disabled={task.status === 'completed'}
                          >
                            <i className="fas fa-check me-2"></i>
                            Mark Completed
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </div>

                    <p className="card-text text-muted text-truncate-2">
                      {task.description}
                    </p>

                    <div className="mb-2">
                      <Badge bg={getPriorityColor(task.priority)} className="me-2">
                        <i className="fas fa-flag me-1"></i>
                        {task.priority}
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

                    <div className="text-muted small">
                      <div>
                        <i className="fas fa-calendar me-1"></i>
                        Due: {formatDate(task.dueDate)}
                      </div>
                      <div>
                        <i className="fas fa-user me-1"></i>
                        Assigned to: {task.assignedTo.username}
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <Row className="mt-4">
              <Col>
                {renderPagination()}
              </Col>
            </Row>
          )}
        </>
      ) : (
        <Card className="text-center py-5">
          <Card.Body>
            <i className="fas fa-inbox fa-4x text-muted mb-3"></i>
            <h4>No tasks found</h4>
            <p className="text-muted">
              {filters.search || filters.status || filters.priority 
                ? 'Try adjusting your filters to find more tasks.'
                : 'Create your first task to get started!'
              }
            </p>
            <Button
              variant="primary"
              onClick={() => setShowCreateModal(true)}
            >
              <i className="fas fa-plus me-1"></i>
              Create Task
            </Button>
          </Card.Body>
        </Card>
      )}

      {/* Create Task Modal */}
      <Modal show={showCreateModal} onHide={() => setShowCreateModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            <i className="fas fa-plus me-2"></i>
            Create New Task
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleCreateTask}>
          <Modal.Body>
            <Row>
              <Col md={6} className="mb-3">
                <Form.Group>
                  <Form.Label>Title *</Form.Label>
                  <Form.Control
                    type="text"
                    value={newTask.title}
                    onChange={(e) => setNewTask(prev => ({ ...prev, title: e.target.value }))}
                    required
                    placeholder="Enter task title"
                  />
                </Form.Group>
              </Col>
              
              <Col md={6} className="mb-3">
                <Form.Group>
                  <Form.Label>Due Date *</Form.Label>
                  <Form.Control
                    type="date"
                    value={newTask.dueDate}
                    onChange={(e) => setNewTask(prev => ({ ...prev, dueDate: e.target.value }))}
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
                rows={3}
                value={newTask.description}
                onChange={(e) => setNewTask(prev => ({ ...prev, description: e.target.value }))}
                required
                placeholder="Describe the task in detail"
              />
            </Form.Group>

            <Row>
              <Col md={6} className="mb-3">
                <Form.Group>
                  <Form.Label>Priority</Form.Label>
                  <Form.Select
                    value={newTask.priority}
                    onChange={(e) => setNewTask(prev => ({ ...prev, priority: e.target.value }))}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              {user?.role === 'admin' && (
                <Col md={6} className="mb-3">
                  <Form.Group>
                    <Form.Label>Assign To</Form.Label>
                    <Form.Select
                      value={newTask.assignedTo}
                      onChange={(e) => setNewTask(prev => ({ ...prev, assignedTo: e.target.value }))}
                    >
                      <option value="">Assign to myself</option>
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
            <Button variant="secondary" onClick={() => setShowCreateModal(false)}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              variant="primary" 
              disabled={createLoading}
            >
              {createLoading ? (
                <>
                  <Spinner animation="border" size="sm" className="me-2" />
                  Creating...
                </>
              ) : (
                <>
                  <i className="fas fa-plus me-1"></i>
                  Create Task
                </>
              )}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
};

export default TaskList;