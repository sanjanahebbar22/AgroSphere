import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import FarmerDashboard from './components/FarmerDashboard';
import PolicyDashboard from './components/PolicyDashboard';
import AdminDashboard from './components/AdminDashboard';
import { AnimatePresence } from 'framer-motion';

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogin = (user) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const renderDashboard = () => {
    if (!currentUser) return null;
    switch (currentUser.role) {
      case 'policymaker':
        return <PolicyDashboard user={currentUser} onLogout={handleLogout} />;
      case 'admin':
        return <AdminDashboard user={currentUser} onLogout={handleLogout} />;
      case 'farmer':
      default:
        return <FarmerDashboard user={currentUser} onLogout={handleLogout} />;
    }
  };

  return (
    <div className="app-container">
      <AnimatePresence mode="wait">
        {!currentUser ? (
          <LandingPage key="landing" onLogin={handleLogin} />
        ) : (
          React.cloneElement(renderDashboard(), { key: currentUser.role })
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
