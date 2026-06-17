import { Navigate, useLocation } from "react-router-dom";

export const RequireAuth = ({ children }) => {
  const location = useLocation();
  const isAuth = Boolean(localStorage.getItem("accessToken"));

  if (!isAuth) {
    return <Navigate to="/auth" state={{ from: location.pathname }} replace />;
  }

  return children;
};
