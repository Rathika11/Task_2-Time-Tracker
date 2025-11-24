import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import Reports from './pages/Reports';
import { useState } from 'react';
export default function App(){
  const [theme, setTheme] = useState(localStorage.getItem('tt_theme') || 'light');
  const nav = useNavigate();
  const logout = () => { localStorage.removeItem('tt_token'); nav('/login'); };
  return (
    <div className={theme}>
      <header className="topbar">
        <Link to="/dashboard">TimeTracker</Link>
        <nav>
          <Link to="/tasks">Tasks</Link>
          <Link to="/reports">Reports</Link>
          <button onClick={()=>{ setTheme(t=>{ const nt = t==='light'?'dark':'light'; localStorage.setItem('tt_theme', nt); return nt; })}}>Toggle Theme</button>
          <button onClick={logout}>Logout</button>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Dashboard/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />
          <Route path="/dashboard" element={<Dashboard/>} />
          <Route path="/tasks" element={<Tasks/>} />
          <Route path="/reports" element={<Reports/>} />
        </Routes>
      </main>
    </div>
  );
}
