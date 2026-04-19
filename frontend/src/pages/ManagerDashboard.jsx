import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../services/AuthContext';

export default function ManagerDashboard() {
  const { accessToken } = useAuth();
  const [progress, setProgress] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [selectedAssignment, setSelectedAssignment] = useState('');

  useEffect(() => {
    axios.get('/api/assignments/', { headers: { Authorization: `Bearer ${accessToken}` } }).then(res => setAssignments(res.data));
    fetchProgress();
  }, []);
  const fetchProgress = async () => {
    const url = selectedAssignment ? `/api/reports/progress/?assignment=${selectedAssignment}` : '/api/reports/progress/';
    const res = await axios.get(url, { headers: { Authorization: `Bearer ${accessToken}` } });
    setProgress(res.data);
  };
  useEffect(() => { fetchProgress(); }, [selectedAssignment]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">📈 Manager Analytics</h1>
        <p className="text-gray-600 mb-6">Monitor trainee performance across all assignments.</p>
        <div className="bg-white rounded-xl shadow p-4 mb-6 flex gap-4 items-center">
          <label className="font-medium">Filter by assignment:</label>
          <select value={selectedAssignment} onChange={e=>setSelectedAssignment(e.target.value)} className="border rounded p-2">
            <option value="">All assignments</option>
            {assignments.map(a=><option key={a.id} value={a.id}>{a.title}</option>)}
          </select>
          <button className="bg-blue-600 text-white px-3 py-2 rounded">Export CSV</button>
        </div>
        <div className="overflow-x-auto bg-white rounded-xl shadow">
          <table className="min-w-full">
            <thead className="bg-gray-200"><tr><th className="p-3 text-left">Trainee</th><th className="p-3 text-left">Assignment</th><th className="p-3 text-left">Score</th><th className="p-3 text-left">Passed/Total</th><th className="p-3 text-left">Submitted At</th></tr></thead>
            <tbody>
              {progress.map(p=>(
                <tr key={p.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{p.trainee_name}</td><td className="p-3">{p.assignment_title}</td>
                  <td className="p-3"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${p.score>=80?'bg-green-100 text-green-800':p.score>=50?'bg-yellow-100 text-yellow-800':'bg-red-100 text-red-800'}`}>{p.score}%</span></td>
                  <td className="p-3">{p.passed_tests} / {p.total_tests}</td><td className="p-3">{new Date(p.submitted_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}