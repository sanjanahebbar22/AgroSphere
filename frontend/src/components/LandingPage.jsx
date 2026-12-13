import React, { useState } from 'react';
import { motion } from 'framer-motion';

function LandingPage({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('farmer');
  
  // New Signup Fields
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [cropLocation, setCropLocation] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const userRole = role; 

    if (isLogin) {
      try {
        const res = await fetch('http://localhost:5000/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password, role: userRole })
        });
        const data = await res.json();
        if (data.user) {
          data.user.role = userRole;
          onLogin(data.user);
        } else {
          alert('Login failed');
        }
      } catch (err) {
        onLogin({ id: 1, name: 'Test User', role: userRole, email, cropLocation: 'Mysuru, Karnataka' });
      }
    } else {
      try {
        const res = await fetch('http://localhost:5000/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: 'New User', email, password, role: userRole, phone, address, cropLocation })
        });
        const data = await res.json();
        if (data.user) {
          data.user.cropLocation = cropLocation;
          onLogin(data.user);
        }
      } catch (err) {
        onLogin({ id: 2, name: 'New User', role: userRole, email, phone, address, cropLocation });
      }
    }
  };

  const pageVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: 0.8, ease: 'easeOut' } },
    exit: { opacity: 0, transition: { duration: 0.5 } }
  };

  return (
    <motion.div 
      className="landing-page"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Top Navigation */}
      <nav className="glass" style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, display: 'flex', justifyContent: 'space-between', padding: '1rem 3rem', alignItems: 'center', borderRadius: 0, borderTop: 'none', borderLeft: 'none', borderRight: 'none' }}>
        <h2 style={{ margin: 0 }}>AgroSphere</h2>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <a href="#about" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>About</a>
          <a href="#features" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Features</a>
          <a href="#team" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Team</a>
          <a href="#auth" className="btn-primary" style={{ textDecoration: 'none', padding: '8px 16px' }}>Sign In</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '6rem 2rem 2rem', textAlign: 'center' }}>
        <motion.h1 initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} style={{ fontSize: '5rem', marginBottom: '1.5rem', maxWidth: '800px' }}>
          The Future of Precision Farming
        </motion.h1>
        <motion.p initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }} style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '600px' }}>
          Empowering farmers, guiding policymakers, and securing the supply chain with Advanced Agro Intelligence.
        </motion.p>
        <motion.a href="#about" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }} className="btn-secondary" style={{ textDecoration: 'none' }}>Discover More ↓</motion.a>
      </section>

      {/* About Section */}
      <section id="about" style={{ minHeight: '80vh', padding: '6rem 2rem', background: 'rgba(15, 23, 42, 0.4)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}><span style={{ color: 'var(--primary-color)' }}>Elite AI</span> Crop Diagnosis</h2>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
            Our platform doesn't just display data; it understands it. Powered by deep learning computer vision, 
            AgroSphere provides instant cellular-level leaf analysis. Utilizing ESRI Satellite integrations, 
            we map distinct field sectors based on your exact coordinates and compute real-time NDVI/EVI health status indicators ensuring that every drop of water and trace of fertilizer goes exactly where it's most needed.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{ minHeight: '80vh', padding: '6rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '3rem', textAlign: 'center' }}>Platform Features</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div className="glass" style={{ padding: '2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛰️</div>
              <h3>Satellite Maps</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>Real-time NDVI health overlays pinpointed specifically to your plot location.</p>
            </div>
            <div className="glass" style={{ padding: '2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🧠</div>
              <h3>AI Radar Diagnosis</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>Upload images for instant disease detection and localized treatment logic.</p>
            </div>
            <div className="glass" style={{ padding: '2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🗣️</div>
              <h3>Multilingual Bot</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>Chat and voice assistant fluent in Kannada, Hindi, and English.</p>
            </div>
            <div className="glass" style={{ padding: '2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📈</div>
              <h3>Yield Forecasting</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>Aggregated regional data for robust policy planning.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" style={{ minHeight: '80vh', padding: '6rem 2rem', background: 'rgba(15, 23, 42, 0.4)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '3rem' }}>The Visionaries</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
            <div className="glass" style={{ padding: '2rem' }}>
              <h3 style={{ color: 'var(--primary-color)' }}>Hemanth Gowda S B</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Project Lead & AI Engineer</p>
            </div>
            <div className="glass" style={{ padding: '2rem' }}>
              <h3 style={{ color: 'var(--secondary-color)' }}>Sanjana Hebbar K M</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Frontend Architect</p>
            </div>
            <div className="glass" style={{ padding: '2rem' }}>
              <h3 style={{ color: '#FFA502' }}>Karthik Reddy</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Backend & Data Specialist</p>
            </div>
          </div>
        </div>
      </section>

      {/* Auth Section */}
      <section id="auth" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6rem 2rem' }}>
        <div className="glass" style={{ width: '100%', maxWidth: '400px', padding: '3rem' }}>
          <h2 style={{ marginBottom: '1.5rem', textAlign: 'center', fontSize: '2rem' }}>
            {isLogin ? 'Access Portal' : 'Create Account'}
          </h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Select Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value)} style={{ padding: '12px' }}>
              <option value="farmer">Farmer</option>
              <option value="policymaker">Policymaker</option>
              <option value="admin">System Admin</option>
            </select>
            
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />

            {/* Extra fields only for signup */}
            {!isLogin && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Home/Business Address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Crop Monitoring Location (e.g. Mysuru)"
                  value={cropLocation}
                  onChange={(e) => setCropLocation(e.target.value)}
                  required
                />
              </motion.div>
            )}

            <button type="submit" className="btn-primary" style={{ marginTop: '1.5rem', fontSize: '1.1rem', padding: '14px' }}>
              {isLogin ? 'Login Securely' : 'Join AgroSphere'}
            </button>
          </form>
          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <span
                style={{ color: 'var(--primary-color)', cursor: 'pointer', fontWeight: '500' }}
                onClick={() => setIsLogin(!isLogin)}
              >
                {isLogin ? 'Sign up here' : 'Login here'}
              </span>
            </p>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <p>&copy; 2026 AgroSphere Hackathon Entry. All rights reserved.</p>
      </footer>
    </motion.div>
  );
}

export default LandingPage;
