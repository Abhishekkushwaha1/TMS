import React, { useState, useEffect } from 'react';
import { 
  Container, Row, Col, Card, Button, Form, Modal, 
  Alert, Spinner, Badge, Table, Dropdown, ProgressBar 
} from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';

const UserManagement = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Create user modal
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);
  const [newUser, setNewUser] = useState({
    username: '',
    email: '',
    password: '',
    role: 'user'
  });

  // Edit user modal
  const [showEditModal, setShowEditModal] = useState(false);
  const [editLoading, setEditLoading] = useState(false);
  const [editUser, setEditUser] = useState({});

  // Delete confirmation
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/users');
      setUsers(response.data);
      setError(null);
    } catch (err) {
      console.error('Fetch users error:', err);
      setError('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      setCreateLoading(true);
      await axios.post('/api/users', newUser);
      
      setShowCreateModal(false);
      setNewUser({
        username: '',
        email: '',
        password: '',
        role: 'user'
      });
      
      fetchUsers(); // Refresh users
    } catch (err) {
      console.error('Create user error:', err);
      setError(err.response?.data?.message || 'Failed to create user');
    } finally {
      setCreateLoading(false);
    }
  };

  const handleEditUser = async (e) => {
    e.preventDefault();
    try {
      setEditLoading(true);
      
      const updateData = {
        username: editUser.username,
        email: editUser.email,
        role: editUser.role,
        isActive: editUser.isActive
      };

      await axios.put(`/api/users/${editUser._id}`, updateData);
      
      setShowEditModal(false);
      fetchUsers(); // Refresh users
    } catch (err) {
      console.error('Update user error:', err);
      setError(err.response?.data?.message || 'Failed to update user');
    } finally {
      setEditLoading(false);
    }
  };

  const handleDeleteUser = async () => {
    try {
      setDeleteLoading(true);
      await axios.delete(`/api/users/${userToDelete._id}`);
      
      setShowDeleteModal(false);
      setUserToDelete(null);
      fetchUsers(); // Refresh users
    } catch (err) {
      console.error('Delete user error:', err);
      setError(err.response?.data?.message || 'Failed to delete user');
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleToggleUserStatus = async (userId, currentStatus) => {
    try {
      await axios.put(`/api/users/${userId}`, { isActive: !currentStatus });
      fetchUsers(); // Refresh users
    } catch (err) {
      console.error('Toggle user status error:', err);
      setError('Failed to update user status');
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getTaskCompletionRate = (stats) => {
    const total = stats.pending + stats['in-progress'] + stats.completed;
    if (total === 0) return 0;
    return (stats.completed / total) * 100;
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

  return (
    <Container className="mt-4">
      {/* Header */}
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1 className="h2 mb-2">
                <i className="fas fa-users me-2"></i>
                User Management
              </h1>
              <p className="text-muted mb-0">
                Manage system users and their permissions
              </p>
            </div>
            <Button
              variant="primary"
              onClick={() => setShowCreateModal(true)}
            >
              <i className="fas fa-user-plus me-1"></i>
              Add User
            </Button>
          </div>
        </Col>
      </Row>

      {error && (
        <Alert variant="danger" className="mb-4">
          <i className="fas fa-exclamation-triangle me-2"></i>
          {error}
        </Alert>
      )}

      {/* Users Table */}
      <Card className="border-0 shadow-sm">
        <Card.Body className="p-0">
          <Table responsive className="mb-0">
            <thead className="bg-light">
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Status</th>
                <th>Task Stats</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((userData) => (
                <tr key={userData._id}>
                  <td>
                    <div className="d-flex align-items-center">
                      <div className="me-3">
                        <i className="fas fa-user-circle fa-2x text-muted"></i>
                      </div>
                      <div>
                        <div className="fw-bold">{userData.username}</div>
                        <div className="text-muted small">{userData.email}</div>
                      </div>
                    </div>
                  </td>
                  
                  <td>
                    <Badge bg={userData.role === 'admin' ? 'warning' : 'info'}>
                      {userData.role}
                    </Badge>
                  </td>
                  
                  <td>
                    <Badge bg={userData.isActive ? 'success' : 'secondary'}>
                      {userData.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </td>
                  
                  <td>
                    <div style={{ minWidth: '200px' }}>
                      <div className="d-flex justify-content-between small mb-1">
                        <span>Tasks: {userData.totalTasks || 0}</span>
                        <span>
                          {getTaskCompletionRate(userData.taskStats || {}).toFixed(0)}% Complete
                        </span>
                      </div>
                      <ProgressBar
                        variant="success"
                        now={getTaskCompletionRate(userData.taskStats || {})}
                        style={{ height: '6px' }}
                      />
                      <div className="d-flex justify-content-between mt-1 small text-muted">
                        <span>
                          <i className="fas fa-clock me-1"></i>
                          {userData.taskStats?.pending || 0}
                        </span>
                        <span>
                          <i className="fas fa-spinner me-1"></i>
                          {userData.taskStats?.['in-progress'] || 0}
                        </span>
                        <span>
                          <i className="fas fa-check me-1"></i>
                          {userData.taskStats?.completed || 0}
                        </span>
                      </div>
                    </div>
                  </td>
                  
                  <td>
                    <span className="text-muted small">
                      {formatDate(userData.createdAt)}
                    </span>
                  </td>
                  
                  <td>
                    <Dropdown>
                      <Dropdown.Toggle
                        variant="outline-secondary"
                        size="sm"
                        id={`dropdown-${userData._id}`}
                      >
                        <i className="fas fa-ellipsis-v"></i>
                      </Dropdown.Toggle>
                      <Dropdown.Menu>
                        <Dropdown.Item
                          onClick={() => {
                            setEditUser(userData);
                            setShowEditModal(true);
                          }}
                        >
                          <i className="fas fa-edit me-2"></i>
                          Edit
                        </Dropdown.Item>
                        
                        <Dropdown.Item
                          onClick={() => handleToggleUserStatus(userData._id, userData.isActive)}
                          disabled={userData._id === user._id}
                        >
                          <i className={`fas fa-${userData.isActive ? 'user-slash' : 'user-check'} me-2`}></i>
                          {userData.isActive ? 'Deactivate' : 'Activate'}
                        </Dropdown.Item>
                        
                        <Dropdown.Divider />
                        
                        <Dropdown.Item
                          className="text-danger"
                          onClick={() => {
                            setUserToDelete(userData);
                            setShowDeleteModal(true);
                          }}
                          disabled={userData._id === user._id}
                        >
                          <i className="fas fa-trash me-2"></i>
                          Delete
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
          
          {users.length === 0 && (
            <div className="text-center py-5">
              <i className="fas fa-users fa-3x text-muted mb-3"></i>
              <h5>No users found</h5>
              <p className="text-muted">Add your first user to get started</p>
            </div>
          )}
        </Card.Body>
      </Card>

      {/* Create User Modal */}
      <Modal show={showCreateModal} onHide={() => setShowCreateModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>
            <i className="fas fa-user-plus me-2"></i>
            Add New User
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleCreateUser}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Username *</Form.Label>
              <Form.Control
                type="text"
                value={newUser.username}
                onChange={(e) => setNewUser(prev => ({ ...prev, username: e.target.value }))}
                required
                placeholder="Enter username"
              />
              <Form.Text className="text-muted">
                Must be at least 3 characters. Letters, numbers, and underscores only.
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email *</Form.Label>
              <Form.Control
                type="email"
                value={newUser.email}
                onChange={(e) => setNewUser(prev => ({ ...prev, email: e.target.value }))}
                required
                placeholder="Enter email address"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Password *</Form.Label>
              <Form.Control
                type="password"
                value={newUser.password}
                onChange={(e) => setNewUser(prev => ({ ...prev, password: e.target.value }))}
                required
                placeholder="Enter password"
                minLength="6"
              />
              <Form.Text className="text-muted">
                Must be at least 6 characters long.
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Role</Form.Label>
              <Form.Select
                value={newUser.role}
                onChange={(e) => setNewUser(prev => ({ ...prev, role: e.target.value }))}
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </Form.Select>
            </Form.Group>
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
                  <i className="fas fa-user-plus me-1"></i>
                  Create User
                </>
              )}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* Edit User Modal */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>
            <i className="fas fa-user-edit me-2"></i>
            Edit User
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleEditUser}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Username *</Form.Label>
              <Form.Control
                type="text"
                value={editUser.username || ''}
                onChange={(e) => setEditUser(prev => ({ ...prev, username: e.target.value }))}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email *</Form.Label>
              <Form.Control
                type="email"
                value={editUser.email || ''}
                onChange={(e) => setEditUser(prev => ({ ...prev, email: e.target.value }))}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Role</Form.Label>
              <Form.Select
                value={editUser.role || 'user'}
                onChange={(e) => setEditUser(prev => ({ ...prev, role: e.target.value }))}
                disabled={editUser._id === user._id}
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </Form.Select>
              {editUser._id === user._id && (
                <Form.Text className="text-muted">
                  You cannot change your own role.
                </Form.Text>
              )}
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Check
                type="checkbox"
                label="Active Account"
                checked={editUser.isActive || false}
                onChange={(e) => setEditUser(prev => ({ ...prev, isActive: e.target.checked }))}
                disabled={editUser._id === user._id}
              />
              {editUser._id === user._id && (
                <Form.Text className="text-muted">
                  You cannot deactivate your own account.
                </Form.Text>
              )}
            </Form.Group>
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
          {userToDelete && (
            <div className="text-center">
              <i className="fas fa-exclamation-triangle fa-3x text-warning mb-3"></i>
              <h5>Are you sure you want to delete this user?</h5>
              <p className="text-muted">
                User: <strong>{userToDelete.username}</strong> ({userToDelete.email})
              </p>
              <p className="text-danger">
                This action cannot be undone. The user will be permanently deleted.
              </p>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button 
            variant="danger" 
            onClick={handleDeleteUser}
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
                Delete User
              </>
            )}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default UserManagement;