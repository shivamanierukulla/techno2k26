import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader">
          <div className="orbit-spinner">
            <div className="orbit-line"></div>
            <div className="orbit-line"></div>
            <div className="orbit-line"></div>
          </div>
          <p>Verifying Auth Credentials...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}
