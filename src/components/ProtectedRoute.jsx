import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function ProtectedRoute({ children }) {
  const { user, checking } = useAuth();
  if (checking) return null;
  return user ? children : <Navigate to="/login" replace />;
}

export function AdminRoute({ children }) {
  const { admin, checking } = useAuth();
  if (checking) return null;
  return admin ? children : <Navigate to="/admin" replace />;
}
