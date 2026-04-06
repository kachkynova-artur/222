import React from 'react';
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
  const currentUser = localStorage.getItem('currentUser');

  return currentUser ? children : <Navigate to="/login" />;
};

export default PrivateRoute;