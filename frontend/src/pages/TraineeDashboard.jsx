import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../services/AuthContext';
import { Link } from 'react-router-dom';

export default function TraineeDashboard() {
  const { accessToken } = useAuth();
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    axios.get('/api/assignments/', {
      headers: { Authorization: `Bearer ${accessToken}` }
    }).then(res => setAssignments(res.data));
  }, [accessToken]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">My LLD Assignments</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {assignments.map(ass => (
          <div key={ass.id} className="bg-white rounded shadow p-4">
            <h2 className="text-xl font-semibold">{ass.title}</h2>
            <p className="text-gray-600 mt-2">{ass.description.substring(0, 100)}</p>
            <Link to={`/assignment/${ass.id}`} className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded">
              Start Task
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}