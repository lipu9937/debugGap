import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../services/AuthContext';
import api from '../services/api';

const AssignmentDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [assignment, setAssignment] = useState(null);
  const [submission, setSubmission] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAssignment = async () => {
      try {
        const res = await api.get(`/assignments/${id}/`);
        setAssignment(res.data);
        if (res.data.submission) setSubmission(res.data.submission);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAssignment();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/assignments/${id}/submit/`, { submission });
      alert('Submission saved!');
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!assignment) return <div>Assignment not found</div>;

  return (
    <div className="assignment-details">
      <h1>{assignment.title}</h1>
      <p>{assignment.description}</p>
      <p>Due: {assignment.due_date}</p>
      {user?.role === 'trainee' && (
        <form onSubmit={handleSubmit}>
          <label htmlFor="submission">Your Solution</label>
          <textarea
            id="submission"
            value={submission}
            onChange={(e) => setSubmission(e.target.value)}
            rows="10"
            cols="80"
          />
          <button type="submit">Submit</button>
        </form>
      )}
      {user?.role === 'manager' && assignment.submission && (
        <div>
          <h3>Trainee Submission</h3>
          <pre>{assignment.submission}</pre>
          <h3>Grade</h3>
          <input type="number" placeholder="Grade" />
          <button>Save Grade</button>
        </div>
      )}
    </div>
  );
};

export default AssignmentDetails;