import React, { useState, useEffect } from 'react';
import { useAuth } from '../services/AuthContext';
import api from '../services/api';

const ManagerDashboard = () => {
  const { user } = useAuth();
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        const res = await api.get('/assignments/manager/');
        setAssignments(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAssignments();
  }, []);

  const handleGradeSubmit = async (assignmentId, traineeId, grade) => {
    try {
      await api.post(`/assignments/${assignmentId}/grade/`, { traineeId, grade });
      // Refresh or update state
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="manager-dashboard">
      <h1>Manager Dashboard</h1>
      <p>Welcome, {user?.name}</p>
      <ul>
        {assignments.map((assignment) => (
          <li key={assignment.id}>
            {assignment.title} - Trainee: {assignment.trainee_name}
            <input
              type="number"
              placeholder="Grade"
              onBlur={(e) => handleGradeSubmit(assignment.id, assignment.trainee_id, e.target.value)}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ManagerDashboard;