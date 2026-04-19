import React from 'react';
import { useAuth } from '../services/AuthContext';

const AdminDashboard = () => {
  const { user } = useAuth();
  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>Welcome, {user?.username} (Admin)</p>
    </div>
  );
};

export default AdminDashboard;