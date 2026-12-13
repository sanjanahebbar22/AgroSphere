import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function PolicyDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('overview');

  const regions = [
    { name: 'Northern Dist.', health: '82%', yieldForecast: '120k tons', waterStress: 'Low' },
    { name: 'Southern Dist.', health: '45%', yieldForecast: '45k tons', waterStress: 'High' },
    { name: 'Eastern Dist.', health: '91%', yieldForecast: '150k tons', waterStress: 'Optimal' },
  ];

  const pageVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.4 } },
    exit: { opacity: 0, x: -20, transition: { duration: 0.2 } }
  };

  const handleCsvDownload = () => {
    const headers = "Region,Avg Health (NDVI),Est. Yield Forecast,Water Stress\n";
    const dataRows = regions.map(r => `${r.name},${r.health},${r.yieldForecast},${r.waterStress}`).join("\n");
    const csvContent = "data:text/csv;charset=utf-8," + headers + dataRows;
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "AgroSphere_Regional_Yield_Report.csv");
    document.body.appendChild(link); // Required for FF
    
    link.click();
    document.body.removeChild(link);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <motion.div key="overview" variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <h2>Policymaker Overview</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>State-level aggregate metrics.</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
              <div className="glass" style={{ padding: '1.5rem' }}>
                <h4 style={{ color: 'var(--text-secondary)' }}>Total Registered Farmers</h4>
                <div style={{ fontSize: '2rem', fontWeight: 600 }}>14,502</div>
              </div>
              <div className="glass" style={{ padding: '1.5rem' }}>
                <h4 style={{ color: 'var(--text-secondary)' }}>Average Yield Health</h4>
                <div style={{ fontSize: '2rem', fontWeight: 600, color: 'var(--primary-color)' }}>78%</div>
              </div>
              <div className="glass" style={{ padding: '1.5rem' }}>
                <h4 style={{ color: 'var(--text-secondary)' }}>Active Subsidies</h4>
                <div style={{ fontSize: '2rem', fontWeight: 600 }}>$1.2M</div>
              </div>
            </div>
          </motion.div>
        );
      case 'yield_forecasting':
        return (
          <motion.div key="yield" variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <h2>📈 Yield Forecasting</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Regional predictions based on current Satellite and AI modeling.</p>
            <div className="glass" style={{ padding: '1.5rem', overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--glass-border)', color: 'var(--text-secondary)' }}>
                    <th style={{ padding: '12px 0' }}>Region</th>
                    <th style={{ padding: '12px 0' }}>Avg Health (NDVI)</th>
                    <th style={{ padding: '12px 0' }}>Est. Yield Forecast</th>
                  </tr>
                </thead>
                <tbody>
                  {regions.map((r, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <td style={{ padding: '12px 0' }}>{r.name}</td>
                      <td style={{ padding: '12px 0' }}>{r.health}</td>
                      <td style={{ padding: '12px 0' }}>{r.yieldForecast}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        );
      case 'resources':
        return (
          <motion.div key="resources" variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <h2>💧 Resources & Water Stress</h2>
            <div className="glass" style={{ padding: '1.5rem', marginTop: '1rem' }}>
              <h3 style={{ marginBottom: '1rem' }}>Water Allocation Index</h3>
              {regions.map((r, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid var(--glass-border)' }}>
                  <span>{r.name}</span>
                  <span style={{ color: r.waterStress === 'High' ? 'var(--error)' : 'var(--primary-color)' }}>{r.waterStress} Stress</span>
                </div>
              ))}
            </div>
          </motion.div>
        );
      case 'sos_alerts':
        return (
          <motion.div key="sos" variants={pageVariants} initial="initial" animate="animate" exit="exit">
             <h2 style={{ color: 'var(--error)' }}>🚨 Emergency SOS Alerts</h2>
             <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Urgent requests from distressed farmers.</p>
             <ul style={{ listStyle: 'none' }}>
              <li style={{ padding: '1.5rem', background: 'rgba(255, 71, 87, 0.1)', border: '1px solid rgba(255,71,87,0.3)', borderRadius: '8px', marginBottom: '1rem' }}>
                <strong>Farmer 092 (Southern Dist.)</strong> - Severe Drought Warning. Requesting immediate water subsidy. 
                <br/><small style={{ color: 'var(--text-secondary)' }}>Reported 2 hours ago</small>
              </li>
              <li style={{ padding: '1.5rem', background: 'rgba(255, 71, 87, 0.1)', border: '1px solid rgba(255,71,87,0.3)', borderRadius: '8px' }}>
                <strong>Farmer 411 (Eastern Dist.)</strong> - Unidentified pest swarm detected by AI. Needs intervention.
                <br/><small style={{ color: 'var(--text-secondary)' }}>Reported 5 hours ago</small>
              </li>
            </ul>
          </motion.div>
        );
      case 'reports':
        return (
          <motion.div key="reports" variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <h2>📄 District Reports</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Export the current snapshot of regional yield and water stress data to a CSV payload for local analysis.</p>
            <div className="glass" style={{ padding: '3rem', textAlign: 'center', border: '1px dashed var(--primary-color)' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📑</div>
              <h3 style={{ marginBottom: '1rem' }}>AgroSphere Regional Yield Report</h3>
              <button className="btn-primary" onClick={handleCsvDownload} style={{ padding: '12px 24px', fontSize: '1.1rem' }}>
                📥 Download Full CSV Report
              </button>
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="dashboard-container fade-in">
      <aside className="sidebar">
        <h2 style={{ color: 'var(--secondary-color)', marginBottom: '1rem' }}>AgroSphere</h2>
        <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Policymaker Portal</span>
        
        <nav className="sidebar-nav">
          <div className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
            📊 Overview
          </div>
          <div className={`nav-item ${activeTab === 'yield_forecasting' ? 'active' : ''}`} onClick={() => setActiveTab('yield_forecasting')}>
            📈 Yield Forecasting
          </div>
          <div className={`nav-item ${activeTab === 'resources' ? 'active' : ''}`} onClick={() => setActiveTab('resources')}>
            💧 Resources
          </div>
          <div className={`nav-item ${activeTab === 'sos_alerts' ? 'active' : ''}`} onClick={() => setActiveTab('sos_alerts')}>
            🚨 SOS Alerts
          </div>
          <div className={`nav-item ${activeTab === 'reports' ? 'active' : ''}`} onClick={() => setActiveTab('reports')}>
            📄 Reports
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

export default PolicyDashboard;
