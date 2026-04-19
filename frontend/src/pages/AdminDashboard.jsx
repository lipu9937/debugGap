import React, { useState, useEffect } from 'react';
import { useAuth } from '../services/AuthContext';
import axios from 'axios';

export default function AdminDashboard() {
  const { accessToken } = useAuth();
  const [assignments, setAssignments] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [testCases, setTestCases] = useState([{ input: '', output: '' }]);

  useEffect(() => { fetchAssignments(); }, []);
  const fetchAssignments = async () => {
    const res = await axios.get('/api/assignments/', { headers: { Authorization: `Bearer ${accessToken}` } });
    setAssignments(res.data);
  };
  const createAssignment = async () => {
    await axios.post('/api/assignments/', { title: newTitle, description: newDesc, test_cases: testCases }, { headers: { Authorization: `Bearer ${accessToken}` } });
    fetchAssignments();
    setNewTitle(''); setNewDesc(''); setTestCases([{ input: '', output: '' }]);
  };
  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-4xl font-bold mb-6">👨‍🏫 Admin Panel – DebugGap</h1>
      <div className="bg-gray-800 rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4">➕ Create New LLD Assignment</h2>
        <input type="text" placeholder="Title" value={newTitle} onChange={e=>setNewTitle(e.target.value)} className="w-full p-2 mb-3 bg-gray-700 rounded" />
        <textarea placeholder="Description (including API failure scenario)" value={newDesc} onChange={e=>setNewDesc(e.target.value)} className="w-full p-2 mb-3 bg-gray-700 rounded h-24" />
        <h3 className="font-medium mb-2">Test Cases</h3>
        {testCases.map((tc, idx) => (
          <div key={idx} className="flex gap-2 mb-2">
            <input placeholder="Input (JSON)" value={tc.input} onChange={e=>{const n=[...testCases]; n[idx].input=e.target.value; setTestCases(n);}} className="flex-1 p-2 bg-gray-700 rounded" />
            <input placeholder="Expected Output" value={tc.output} onChange={e=>{const n=[...testCases]; n[idx].output=e.target.value; setTestCases(n);}} className="flex-1 p-2 bg-gray-700 rounded" />
          </div>
        ))}
        <button onClick={()=>setTestCases([...testCases,{input:'',output:''}])} className="text-blue-400 mr-3">+ Add test case</button>
        <button onClick={createAssignment} className="bg-green-600 px-4 py-2 rounded mt-3">Publish Assignment</button>
      </div>
      <h2 className="text-2xl font-semibold mb-3">📚 Existing Assignments</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {assignments.map(ass => (
          <div key={ass.id} className="bg-gray-800 p-4 rounded-xl">
            <h3 className="text-xl font-bold">{ass.title}</h3>
            <p className="text-gray-400 mt-1">{ass.description.substring(0,100)}</p>
            <p className="text-sm text-blue-300 mt-2">Test cases: {ass.test_cases?.length || 0}</p>
          </div>
        ))}
      </div>
    </div>
  );
}