import { Navigate } from 'react-router-dom';

// /saved-news solo se ve con la sesión iniciada; si no, se vuelve a la página principal.
function ProtectedRoute({ isLoggedIn, isAuthChecked, children }) {
  if (!isAuthChecked) {
    return null;
  }
  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }
  return children;
}

export default ProtectedRoute;
