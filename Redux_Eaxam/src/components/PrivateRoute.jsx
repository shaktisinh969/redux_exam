import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

function PrivateRoute({ children }) {
  const auth = useSelector(
    (state) => state.auth.isAuthenticated
  );

  return auth ? children : <Navigate to="/login" />;
}

export default PrivateRoute;