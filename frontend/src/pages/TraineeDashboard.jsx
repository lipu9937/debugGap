import React from 'react';
import { useAuth } from '../services/AuthContext';

const TraineeDashboard = () => {
  const { user } = useAuth();
  return (
    <div>
      <h1>Trainee Dashboard</h1>
      <p>Welcome, {user?.username}</p>
    </div>
  );
};

export default TraineeDashboard;