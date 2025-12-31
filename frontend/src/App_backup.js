import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import AdminProtectedRoute from './components/AdminProtectedRoute';

// Import pages (we'll create these next)
import Login from './pages/Login';
import AdminLogin from './pages/AdminLogin';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ModernDashboard from './pages/ModernDashboard';
import AdminDashboard from './pages/AdminDashboard';
import TaskList from './pages/TaskList';
import TaskDetails from './pages/TaskDetails';
import UserManagement from './pages/UserManagement';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ModernDashboard from './pages/ModernDashboard';
import AdminDashboard from './pages/AdminDashboard';
import TaskList from './pages/TaskList';
import TaskDetails from './pages/TaskDetails';
import UserManagement from './pages/UserManagement';

function AppContent() {
  const location = useLocation();
  const isModernRoute = location.pathname === '/modern' || location.pathname === '/dashboard';

  return (
    <div className={`App ${isModernRoute ? '' : 'd-flex flex-column min-vh-100'}`}>
      {!isModernRoute && <Navigation />}
      <main className={isModernRoute ? '' : 'flex-grow-1'}>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/register" element={<Register />} />
          
          {/* User Protected routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <ModernDashboard />
              </ProtectedRoute>
            }
          />
          
          {/* Modern Dashboard */}
          <Route
            path="/modern"
            element={
              <ProtectedRoute>
                <ModernDashboard />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/tasks"
            element={
              <ProtectedRoute>
                <TaskList />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/tasks/:id"
            element={
              <ProtectedRoute>
                <TaskDetails />
              </ProtectedRoute>
            }
          />
          
          {/* Admin only routes */}
          <Route
            path="/admin/dashboard"
            element={
              <AdminProtectedRoute>
                <AdminDashboard />
              </AdminProtectedRoute>
            }
          />
          
          <Route
            path="/users"
            element={
              <AdminProtectedRoute>
                <UserManagement />
              </AdminProtectedRoute>
            }
          />
          
          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </main>
      {!isModernRoute && <Footer />}
    </div>
  );
}
function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;