import { useState } from 'react';
import axios from 'axios';

export default function FarmerHistory() {
  const [phone, setPhone] = useState('');
  const [history, setHistory] = useState<any>(null);

  const fetchHistory = () => {
  axios.get(`http://127.0.0.1:8000/api/history/${phone}/`)
    .then(res => setHistory(res.data))
    .catch(err => {
      console.error("Error fetching history:", err);
      setHistory({ error: "Farmer not found" });
    });
};




  return (
    <div className="p-4 bg-white rounded shadow-md">
      <h2 className="text-xl font-bold text-green-700 mb-2">📜 Farmer Query History</h2>
      <input
        type="text"
        placeholder="Enter farmer phone number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="border px-3 py-2 rounded w-full mb-2"
      />
      <button
        onClick={fetchHistory}
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      >
        🔍 Fetch History
      </button>

      {history && history.error && (
        <p className="text-red-500 mt-2">{history.error}</p>
      )}

      {history && history.history && (
        <div className="mt-4 space-y-4">
          <h3 className="font-semibold">Farmer: {history.farmer}</h3>
          {history.history.map((q: any, i: number) => (
            <div key={i} className="border p-3 rounded">
              <p><strong>📝 Query:</strong> {q.query_text}</p>
              <p><strong>💬 Response:</strong> {q.response}</p>
              <p><strong>🌿 Diagnosis:</strong> {q.diagnosis || 'N/A'}</p>
              <p><strong>🎯 Confidence:</strong> {q.confidence}</p>
              <p><strong>🚨 Escalated:</strong> {q.escalated ? 'Yes' : 'No'}</p>
              <p><strong>✅ Resolved:</strong> {q.resolved ? 'Yes' : 'No'}</p>
              <p><strong>⏰ Timestamp:</strong> {new Date(q.timestamp).toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
