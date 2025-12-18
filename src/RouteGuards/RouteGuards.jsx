import { Navigate } from 'react-router-dom';

export const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('feed-back-pulse');
  
  if (!token) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

export const PublicRoute = ({ children }) => {
  const token = localStorage.getItem('feed-back-pulse');

  if (token) {
    return <Navigate to="/home" replace />;
  }

  return children;
};