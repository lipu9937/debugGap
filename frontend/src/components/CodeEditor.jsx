import React from 'react';
export default function CodeEditor({ value, onChange }) {
  return <textarea value={value} onChange={e => onChange(e.target.value)} className="w-full h-96 font-mono text-sm p-3 border rounded bg-gray-50" spellCheck="false" />;
}