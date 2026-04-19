import React from 'react';
import { useAuth } from '../services/AuthContext';

const ManagerDashboard = () => {
  const { user } = useAuth();
  return (
    <div>
      <h1>Manager Dashboard</h1>
      <p>Welcome, {user?.username}</p>
    </div>
  );
};

export default ManagerDashboard;