import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../services/AuthContext';
import CodeEditor from '../components/CodeEditor';

export default function AssignmentDetail() {
  const { id } = useParams();
  const { accessToken } = useAuth();
  const [assignment, setAssignment] = useState(null);
  const [code, setCode] = useState('');
  const [result, setResult] = useState(null);

  useEffect(() => {
    axios.get(`/api/assignments/${id}/`, {
      headers: { Authorization: `Bearer ${accessToken}` }
    }).then(res => {
      setAssignment(res.data);
      setCode(res.data.starter_code);
    });
  }, [id, accessToken]);

  const handleSubmit = async () => {
    const res = await axios.post(`/api/submissions/submit/${id}/`, { code }, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    setResult(res.data);
  };

  if (!assignment) return <div>Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold">{assignment.title}</h1>
      <p className="mt-2">{assignment.description}</p>
      <div className="mt-4">
        <h3 className="font-semibold">Your Code:</h3>
        <CodeEditor value={code} onChange={setCode} />
        <button onClick={handleSubmit} className="mt-3 bg-green-600 text-white px-4 py-2 rounded">Run & Submit</button>
      </div>
      {result && (
        <div className="mt-6 p-4 bg-gray-100 rounded">
          <p>Score: {result.score}%</p>
          <p>Passed: {result.passed_tests} / {result.total_tests}</p>
          <pre className="text-sm mt-2">{JSON.stringify(result.details, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}