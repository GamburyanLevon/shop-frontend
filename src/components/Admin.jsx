import React, { useEffect, useState } from 'react';
import { getAdminSummary } from '../api';

export default function Admin() {
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getAdminSummary()
      .then((data) => setSummary(data))
      .catch((e) => {
        console.error(e);
        setError('Unable to load summary');
      });
  }, []);

  return (
    <div className="bg-white p-6 rounded shadow">
      <h1 className="text-xl font-bold mb-4">Admin Summary</h1>
      {error && <div className="text-red-600">{error}</div>}
      <pre className="text-sm">{summary ? JSON.stringify(summary, null, 2) : 'Loading...'}</pre>
    </div>
  );
}