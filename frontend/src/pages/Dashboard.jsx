import { useEffect, useState } from 'react';
import API from '../api';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    API.get('/tasks')
      .then(r => setTasks(r.data))
      .catch(() => {});
  }, []);

  const map = {};
  tasks.forEach(t =>
    t.timeEntries.forEach(e => {
      if (!e.end) return;
      const d = new Date(e.start).toISOString().slice(0, 10);
      map[d] = (map[d] || 0) + (e.durationSec || 0) / 60;
    })
  );

  const chartData = Object.keys(map)
    .sort()
    .map(d => ({ date: d, minutes: Math.round(map[d]) }));

  return (
    <div className="container">
      <h2>Dashboard</h2>

      <div className="chart-wrapper">
        <LineChart width={700} height={300} data={chartData}>
          <CartesianGrid stroke="#555" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line dataKey="minutes" type="monotone" stroke="#82ca9d" />
        </LineChart>
      </div>

      <h3>Your Tasks</h3>
      <ul>
        {tasks.map(t => (
          <li key={t._id}>
            {t.title} — {Math.round((t.totalSeconds || 0) / 60)} mins
          </li>
        ))}
      </ul>
    </div>
  );
}
