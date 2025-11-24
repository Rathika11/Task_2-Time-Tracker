import { useEffect, useState } from 'react';
import API from '../api';

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  useEffect(() => {
    load();
    const timer = setInterval(() => {
      load(); // auto refresh every second to show running timer
    }, 1000);

    return () => clearInterval(timer); 
  }, []);

  const load = () => API.get('/tasks').then(r => setTasks(r.data));

  const create = async () => {
    if (!title) return;
    await API.post('/tasks', { title });
    setTitle('');
    load();
  };

  const start = async (id) => {
    await API.post(`/tasks/${id}/start`);
    load();
  };

  const stop = async (id) => {
    await API.post(`/tasks/${id}/stop`);
    load();
  };

  const getRunningMinutes = (task) => {
    const runningEntry = task.timeEntries.find(e => !e.end);
    if (!runningEntry) return 0;

    const now = new Date();
    const start = new Date(runningEntry.start);

    return Math.floor((now - start) / 60000); // milliseconds → minutes
  };

  return (
    <div className="container">
      <h2>Tasks</h2>

      <input
        placeholder="New task title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button onClick={create}>Create</button>

      <ul>
        {tasks.map(t => {
          const running = t.timeEntries.some(e => !e.end);
          const totalMinutes = Math.floor((t.totalSeconds || 0) / 60);
          const runningMinutes = running ? getRunningMinutes(t) : 0;

          return (
            <li key={t._id}>
              <strong>{t.title}</strong> — 
              {running ? `${totalMinutes + runningMinutes} mins (Running...)`
                      : `${totalMinutes} mins`}

              {!running ? (
                <button onClick={() => start(t._id)}>Start</button>
              ) : (
                <button onClick={() => stop(t._id)}>Stop</button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
