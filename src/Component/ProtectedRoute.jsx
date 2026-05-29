import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute({ isauth }) {
  return isauth ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoute;