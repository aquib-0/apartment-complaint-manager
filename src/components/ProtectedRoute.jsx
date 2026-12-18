import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function ProtectedRoute({ allowedRoles }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Wait until /api/auth/me finishes checking the token before redirecting
  if (loading) {
    return <div style={{ padding: '2rem' }}>Checking session...</div>;
  }

  // 1. Not logged in -> send to login, remembering where they tried to go
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 2. Logged in, but wrong role -> send to 403 Unauthorized page
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  // 3. Authorized -> render child route
  return <Outlet />;
}