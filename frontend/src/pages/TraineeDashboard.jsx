import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../services/AuthContext';
import api from '../services/api';

const TraineeDashboard = () => {
  const { user } = useAuth();
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        const res = await api.get('/assignments/trainee/');
        setAssignments(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAssignments();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="trainee-dashboard">
      <h1>My Assignments</h1>
      <p>Welcome, {user?.name}</p>
      <ul>
        {assignments.map((assignment) => (
          <li key={assignment.id}>
            <Link to={`/assignment/${assignment.id}`}>
              {assignment.title} - Status: {assignment.status}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TraineeDashboard;