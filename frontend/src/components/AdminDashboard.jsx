import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function AdminDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('overview');

  const pageVariants = {
    initial: { opacity: 0, scale: 0.98 },
    animate: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
    exit: { opacity: 0, scale: 0.98, transition: { duration: 0.2 } }
  };

  const mockTrafficData = [
    { time: '08:00', visitors: 120 },
    { time: '10:00', visitors: 300 },
    { time: '12:00', visitors: 450 },
    { time: '14:00', visitors: 380 },
    { time: '16:00', visitors: 500 },
    { time: '18:00', visitors: 200 },
    { time: '20:00', visitors: 150 },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <AdminOverview pageVariants={pageVariants} mockTrafficData={mockTrafficData} />;
      case 'system_logs':
        return <SystemLogs pageVariants={pageVariants} />;
      case 'ai_models':
        return <AIModels pageVariants={pageVariants} />;
      default:
        return null;
    }
  };

  return (
    <div className="dashboard-container fade-in">
      <aside className="sidebar">
        <h2 style={{ color: '#F8EFBA', marginBottom: '1rem' }}>AgroSphere</h2>
        <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>System Admin</span>
        
        <nav className="sidebar-nav">
          <div className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
            📊 Overview & Traffic
          </div>
          <div className={`nav-item ${activeTab === 'system_logs' ? 'active' : ''}`} onClick={() => setActiveTab('system_logs')}>
            ⚙️ System Logs
          </div>
          <div className={`nav-item ${activeTab === 'ai_models' ? 'active' : ''}`} onClick={() => setActiveTab('ai_models')}>
            🧠 AI Models
          </div>
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)' }}>
          <div className="nav-item" onClick={onLogout} style={{ color: 'var(--error)' }}>
            🚪 Sign Out
          </div>
        </div>
      </aside>

      <main className="dashboard-content">
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
          <span>Logged in as <strong>{user.name}</strong></span>
        </div>
        <AnimatePresence mode="wait">
          {renderContent()}
        </AnimatePresence>
      </main>
    </div>
  );
}

// System Overview Subcomponent
function AdminOverview({ pageVariants, mockTrafficData }) {
  const [search, setSearch] = useState('');
  const allUsers = [
    { email: 'karthik.r@agro.in', name: 'Karthik', role: 'Farmer', time: '2 mins ago', status: 'Online' },
    { email: 'hemanth.admin@system', name: 'Hemanth', role: 'Admin', time: '15 mins ago', status: 'Online' },
    { email: 'sam.policy@gov.in', name: 'Sam', role: 'Policymaker', time: '1 hour ago', status: 'Offline' },
    { email: 'vikas.farmer@agro.in', name: 'Vikas', role: 'Farmer', time: '2 hours ago', status: 'Offline' },
    { email: 'sanjana.data@agro.in', name: 'Sanjana', role: 'System', time: 'Just now', status: 'Online' }
  ];

  const filteredUsers = allUsers.filter(u => u.email.includes(search.toLowerCase()) || u.role.toLowerCase().includes(search.toLowerCase()) || u.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <h2 style={{ marginBottom: '0.5rem' }}>System Overview</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Live traffic metrics and engagement analytics.</p>
      
      {/* Top Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="glass" style={{ padding: '1.5rem' }}>
          <h4 style={{ color: 'var(--text-secondary)' }}>Total Registered Users</h4>
          <div style={{ fontSize: '2.5rem', fontWeight: 600 }}>1,204</div>
        </div>
        <div className="glass" style={{ padding: '1.5rem', background: 'rgba(46, 213, 115, 0.05)', border: '1px solid rgba(46, 213, 115, 0.2)' }}>
          <h4 style={{ color: 'var(--text-secondary)' }}>Active Visitors (Live)</h4>
          <div style={{ fontSize: '2.5rem', fontWeight: 600, color: 'var(--primary-color)' }}>84</div>
        </div>
        <div className="glass" style={{ padding: '1.5rem' }}>
          <h4 style={{ color: 'var(--text-secondary)' }}>Model API Calls Today</h4>
          <div style={{ fontSize: '2.5rem', fontWeight: 600, color: 'var(--secondary-color)' }}>5,321</div>
        </div>
      </div>

      {/* Traffic Chart */}
      <div className="glass" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1.5rem' }}>📈 API & Traffic Volume</h3>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <AreaChart data={mockTrafficData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--primary-color)" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="var(--primary-color)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="time" stroke="var(--text-secondary)" />
              <YAxis stroke="var(--text-secondary)" />
              <Tooltip contentStyle={{ background: 'var(--bg-color)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: '#fff' }} />
              <Area type="monotone" dataKey="visitors" stroke="var(--primary-color)" fillOpacity={1} fill="url(#colorVisits)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      {/* Enhanced User Log */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0 }}>👥 Recent Logins</h3>
        <input 
          type="text" 
          placeholder="Search by name, email or role..." 
          value={search} 
          onChange={(e) => setSearch(e.target.value)} 
          style={{ width: '300px', padding: '8px 12px', background: 'rgba(255,255,255,0.05)' }} 
        />
      </div>
      <div className="glass" style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--glass-border)', color: 'var(--text-secondary)', background: 'rgba(0,0,0,0.2)' }}>
              <th style={{ padding: '16px' }}>Status</th>
              <th style={{ padding: '16px' }}>Name / Email</th>
              <th style={{ padding: '16px' }}>Role</th>
              <th style={{ padding: '16px' }}>Timestamp</th>
              <th style={{ padding: '16px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((u, i) => (
              <tr key={i} style={{ borderBottom: i === filteredUsers.length - 1 ? 'none' : '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: u.status === 'Online' ? 'var(--primary-color)' : 'var(--text-secondary)' }}></div>
                    {u.status}
                  </div>
                </td>
                <td style={{ padding: '16px' }}>
                  <strong>{u.name}</strong><br/>
                  <small style={{ color: 'var(--text-secondary)' }}>{u.email}</small>
                </td>
                <td style={{ padding: '16px' }}>
                   <span style={{ 
                      padding: '4px 8px', 
                      borderRadius: '4px', 
                      background: u.role === 'Admin' ? 'rgba(255, 165, 2, 0.2)' : u.role === 'Policymaker' ? 'rgba(30, 144, 255, 0.2)' : 'rgba(46, 213, 115, 0.2)',
                      color: u.role === 'Admin' ? '#FFA502' : u.role === 'Policymaker' ? '#1E90FF' : 'var(--primary-color)',
                      fontSize: '0.85rem'
                   }}>{u.role}</span>
                </td>
                <td style={{ padding: '16px', color: 'var(--text-secondary)' }}>{u.time}</td>
                <td style={{ padding: '16px' }}>
                  <button style={{ background: 'transparent', border: '1px solid var(--glass-border)', padding: '6px 12px', color: '#fff', borderRadius: '4px' }}>Inspect</button>
                </td>
              </tr>
            ))}
            {filteredUsers.length === 0 && (
              <tr><td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>No recent logins found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

// Live ticking System Logs Subcomponent
function SystemLogs({ pageVariants }) {
  const defaultLogs = [
    { time: '12:45:01 PM', type: 'INFO', msg: 'Database connected (PostgreSQL) - OK', color: 'var(--primary-color)' },
    { time: '12:45:15 PM', type: 'INFO', msg: 'MongoDB cluster accessible - OK', color: 'var(--primary-color)' },
    { time: '12:46:22 PM', type: 'WARN', msg: 'Rate limit approaching for Weather API (80/100).', color: 'var(--warning)' },
    { time: '1:02:11 PM', type: 'ERR', msg: 'Failed to fetch Esri Tiles (Timeout). Retrying...', color: 'var(--error)' },
    { time: '1:03:00 PM', type: 'INFO', msg: 'Esri Tiles Restored.', color: 'var(--primary-color)' },
  ];
  
  const [logs, setLogs] = useState(defaultLogs);
  const logContainerRef = useRef(null);

  useEffect(() => {
    // Simulate live incoming traffic logs
    const interval = setInterval(() => {
      const msgs = [
        { type: 'INFO', msg: 'Authentication token refreshed for user_id: 1192', color: 'var(--text-secondary)' },
        { type: 'INFO', msg: 'AI diagnosis requested by Frontend Worker', color: 'var(--secondary-color)' },
        { type: 'INFO', msg: 'Yield Prediction routine executed successfully.', color: 'var(--primary-color)' },
        { type: 'WARN', msg: 'High memory usage detected on AI container node.', color: 'var(--warning)' }
      ];
      const randomMsg = msgs[Math.floor(Math.random() * msgs.length)];
      const date = new Date();
      setLogs(prev => [...prev, { time: date.toLocaleTimeString(), ...randomMsg }]);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <h2>⚙️ Live System Logs</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Real-time stream of core server components and events.</p>
      <div 
        ref={logContainerRef}
        className="glass" 
        style={{ background: '#000', padding: '1.5rem', borderRadius: '8px', fontFamily: 'monospace', fontSize: '0.95rem', height: '500px', overflowY: 'auto' }}
      >
        {logs.map((log, i) => (
          <div key={i} style={{ marginBottom: '0.5rem', display: 'flex', gap: '1rem' }}>
            <span style={{ color: '#555', minWidth: '100px' }}>[{log.time}]</span>
            <span style={{ color: log.type === 'ERR' ? 'var(--error)' : log.type === 'WARN' ? 'var(--warning)' : '#1E90FF', fontWeight: 'bold', minWidth: '50px' }}>[{log.type}]</span>
            <span style={{ color: log.color }}>{log.msg}</span>
          </div>
        ))}
        <div style={{ marginTop: '1rem', color: '#555', fontStyle: 'italic' }}>Waiting for incoming events...</div>
      </div>
    </motion.div>
  );
}

// AI Models Controls
function AIModels({ pageVariants }) {
  const [retraining, setRetraining] = useState(false);
  const [progress, setProgress] = useState(0);

  const triggerRetrain = () => {
    if (retraining) return;
    setRetraining(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setRetraining(false);
          return 100;
        }
        return p + 5;
      });
    }, 200);
  };

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <h2>🧠 AI Models & ML Pipelines</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Active model monitoring and training controls.</p>
      
      <div className="glass" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3 style={{ marginBottom: '0.5rem' }}>Leaf Disease CNN (v2.1)</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Framework: PyTorch | Up for: 14 Days | Last Accuracy Check: 98.4%</p>
          </div>
          <div style={{ padding: '8px 16px', background: 'rgba(46, 213, 115, 0.2)', border: '1px solid var(--primary-color)', color: 'var(--primary-color)', borderRadius: '16px', fontWeight: 'bold' }}>
            ONLINE
          </div>
        </div>
        
        {retraining && (
          <div style={{ marginTop: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              <span>Feeding Image Data...</span>
              <span>{progress}%</span>
            </div>
            <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ width: `${progress}%`, height: '100%', background: 'linear-gradient(90deg, var(--secondary-color), var(--primary-color))', transition: 'width 0.2s' }}></div>
            </div>
          </div>
        )}

        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
          <button className="btn-primary" onClick={triggerRetrain} disabled={retraining} style={{ width: 'auto' }}>
            {retraining ? 'Retraining via GPU Pool...' : 'Trigger Dataset Retraining'}
          </button>
        </div>
      </div>

      <div className="glass" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3 style={{ marginBottom: '0.5rem' }}>Yield Forecasting LSTM (v1.0)</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Framework: TensorFlow | Up for: 30 Days | Last Error Rate: ~4.2%</p>
          </div>
          <div style={{ padding: '8px 16px', background: 'rgba(46, 213, 115, 0.2)', border: '1px solid var(--primary-color)', color: 'var(--primary-color)', borderRadius: '16px', fontWeight: 'bold' }}>
            ONLINE
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default AdminDashboard;
