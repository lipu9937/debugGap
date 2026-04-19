import React, { useState, useEffect } from 'react';
import { useAuth } from '../services/AuthContext';
import api from '../services/api';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [assignments, setAssignments] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [assignmentsRes, usersRes] = await Promise.all([
          api.get('/assignments/'),
          api.get('/users/')
        ]);
        setAssignments(assignmentsRes.data);
        setUsers(usersRes.data);
      } catch (err) {
        console.error('Failed to fetch data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <p>Welcome, {user?.name}</p>
      <section>
        <h2>All Assignments</h2>
        <ul>
          {assignments.map((assignment) => (
            <li key={assignment.id}>{assignment.title}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>All Users</h2>
        <ul>
          {users.map((user) => (
            <li key={user.id}>{user.name} ({user.role})</li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default AdminDashboard;