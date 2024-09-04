import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    // Redirect to login page if the user is not authenticated
    return <Navigate to="/admin/login" />;
  }

  return children;
};

export default ProtectedRoute;