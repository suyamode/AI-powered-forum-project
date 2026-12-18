import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext.jsx';
import styles from './ProtectedRoute.module.css';

/**
 * Protects authenticated pages and optionally restricts them to a role.
 * Admin API endpoints enforce authorization independently on the server.
 */
export default function ProtectedRoute({ children, requiredRole }) {
  const { isAuthenticated, loading, user } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className={styles.protectedRoute__screen} role='status'>
        <div className={styles.protectedRoute__spinner} aria-hidden />
        <span>Checking your session…</span>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to='/auth' state={{ from: location }} replace />;
  }

  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to='/dashboard' replace />;
  }

  return children;
}
