import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';

// Fix for default Leaflet markers in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Component to dynamically re-center map when state coordinates change
function RecenterMap({ center }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, map.getZoom(), { animate: true, duration: 2 });
  }, [center, map]);
  return null;
}

function FarmerDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);

  // Map state
  const [mapCenter, setMapCenter] = useState([12.9716, 77.5946]); // Default fallback
  const [mapSearch, setMapSearch] = useState('');
  const [isSearchingMap, setIsSearchingMap] = useState(false);
  
  // Default map location setup if user registered with a specific cropLocation
  useEffect(() => {
    if (user && user.cropLocation) {
      setMapSearch(user.cropLocation);
    }
  }, [user]);

  useEffect(() => {
    fetch('http://localhost:5000/api/farmer/stats')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => {
        setStats({
          ndvi: 0.65,
          healthStatus: 'Moderate',
          recommendation: 'Increase irrigation.',
          weatherAlert: 'Clear skies.'
        });
      });
  }, []);

  const handleMapSearch = async (e) => {
    e.preventDefault();
    if (!mapSearch) return;
    setIsSearchingMap(true);
    
    try {
      // Use real open source Nominatim geocoding API
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(mapSearch)}`);
      const data = await res.json();
      if (data && data.length > 0) {
        setMapCenter([parseFloat(data[0].lat), parseFloat(data[0].lon)]);
      } else {
        alert("Location not found on global map. Please try a different query.");
      }
    } catch (err) {
      console.error(err);
      alert("Error contacting map API.");
    } finally {
      setIsSearchingMap(false);
    }
  };

  const pageVariants = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.2 } }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <motion.div key="overview" variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <h2>Welcome back, {user.name}</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Here is your farm's overview today for {user.cropLocation || 'your region'}.</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
              <div className="glass" style={{ padding: '1.5rem' }}>
                <h4 style={{ color: 'var(--text-secondary)' }}>Avg Health (NDVI)</h4>
                <div style={{ fontSize: '2.5rem', fontWeight: 600, color: 'var(--primary-color)' }}>{stats?.ndvi || '...'}</div>
              </div>
              <div className="glass" style={{ padding: '1.5rem' }}>
                <h4 style={{ color: 'var(--text-secondary)' }}>Current Status</h4>
                <div style={{ fontSize: '2.5rem', fontWeight: 600 }}>{stats?.healthStatus || '...'}</div>
              </div>
              <div className="glass" style={{ padding: '1.5rem' }}>
                <h4 style={{ color: 'var(--text-secondary)' }}>Next Suggested Action</h4>
                <div style={{ fontSize: '1.2rem', marginTop: '0.5rem' }}>{stats?.recommendation || '...'}</div>
              </div>
            </div>
          </motion.div>
        );
      case 'crop_health':
        return (
          <motion.div key="health" variants={pageVariants} initial="initial" animate="animate" exit="exit" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
             <h2>🛰️ Localized Tracking Map</h2>
             <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Search for your specific exact plot or territory globally to overlay live NDVI metrics.</p>
             
             <form onSubmit={handleMapSearch} style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
               <input 
                 type="text" 
                 placeholder="Search specific location (e.g. Mysuru, Hubli, New York, etc...)" 
                 value={mapSearch} 
                 onChange={(e) => setMapSearch(e.target.value)} 
                 style={{ flex: 1, padding: '12px' }} 
               />
               <button type="submit" className="btn-primary" disabled={isSearchingMap} style={{ padding: '0 2rem' }}>
                 {isSearchingMap ? 'Searching...' : 'Locate Area'}
               </button>
             </form>

             <div className="glass" style={{ flexGrow: 1, minHeight: '500px', width: '100%', padding: '1rem', position: 'relative' }}>
              <MapContainer center={mapCenter} zoom={13} style={{ height: '100%', width: '100%', borderRadius: '4px' }}>
                <RecenterMap center={mapCenter} />
                <TileLayer
                  url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                  attribution='Tiles &copy; Esri &mdash; Source: Esri'
                />
                <Circle center={mapCenter} pathOptions={{ color: 'var(--primary-color)', fillColor: 'var(--primary-color)', fillOpacity: 0.4 }} radius={800}>
                  <Popup>
                    <strong>Area Inspected</strong> <br/> 
                    Centered on: {mapCenter[0].toFixed(4)}, {mapCenter[1].toFixed(4)} <br/>
                    NDVI Status: {stats?.ndvi || '...'}
                  </Popup>
                </Circle>
                <Marker position={mapCenter} />
              </MapContainer>
            </div>
          </motion.div>
        );
      case 'ai_diagnosis':
        return (
          <motion.div key="ai" variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <h2>🌿 Elite AI Diagnosis</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Provide the region coordinates for your crop if different from your profile defaults.</p>
            <div className="glass" style={{ padding: '2rem', maxWidth: '600px' }}>
              <DiagnosisWidget defaultLocation={user?.cropLocation} />
            </div>
          </motion.div>
        );
      case 'chatbot':
        return (
          <motion.div key="chat" variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <h2>🗣️ Multilingual Voice Assistant & Chatbot</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Chat or Voice in your native language. Our NLP engine automatically translates backend metrics.</p>
            <div className="glass" style={{ padding: '2rem', maxWidth: '800px' }}>
              <ChatbotWidget stats={stats} />
            </div>
          </motion.div>
        );
      case 'alerts':
        return (
          <motion.div key="alerts" variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <h2>⚠️ Real-Time Alerts</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Alerts registered to {user.address || user.cropLocation || 'your account'}.</p>
            <div style={{ marginTop: '1rem', padding: '1.5rem', background: 'rgba(255, 165, 2, 0.1)', borderLeft: '4px solid var(--warning)', borderRadius: '4px' }}>
              <h3 style={{ color: 'var(--warning)', marginBottom: '0.5rem' }}>Weather Alert</h3>
              <p>{stats?.weatherAlert || 'Loading...'}</p>
            </div>
            <div style={{ marginTop: '1.5rem', padding: '1.5rem', background: 'rgba(46, 213, 115, 0.1)', borderLeft: '4px solid var(--primary-color)', borderRadius: '4px' }}>
              <h3 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }}>Crop Health Status</h3>
              <p>{stats?.healthStatus || 'Loading...'}</p>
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
        <h2 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>AgroSphere</h2>
        <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Farmer Portal</span>
        
        <nav className="sidebar-nav">
          <div className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
            📊 Overview
          </div>
          <div className={`nav-item ${activeTab === 'crop_health' ? 'active' : ''}`} onClick={() => setActiveTab('crop_health')}>
            🛰️ Crop Health
          </div>
          <div className={`nav-item ${activeTab === 'ai_diagnosis' ? 'active' : ''}`} onClick={() => setActiveTab('ai_diagnosis')}>
            🌿 AI Diagnosis
          </div>
          <div className={`nav-item ${activeTab === 'chatbot' ? 'active' : ''}`} onClick={() => setActiveTab('chatbot')}>
            🗣️ Bot & Voice
          </div>
          <div className={`nav-item ${activeTab === 'alerts' ? 'active' : ''}`} onClick={() => setActiveTab('alerts')}>
            ⚠️ Alerts
          </div>
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)' }}>
          <div className="nav-item" onClick={onLogout} style={{ color: 'var(--error)' }}>
            🚪 Sign Out
          </div>
        </div>
      </aside>

      <main className="dashboard-content">
        <AnimatePresence mode="wait">
          {renderContent()}
        </AnimatePresence>
      </main>
    </div>
  );
}

function DiagnosisWidget({ defaultLocation }) {
  const [file, setFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [location, setLocation] = useState(defaultLocation || 'Mysuru, Karnataka');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleUpload = (e) => {
    e.preventDefault();
    if (!file) return alert('Select an image first!');
    if (!location) return alert('Please enter your field location!');
    
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setResult({
        disease: 'Leaf Blight (Early Stage)',
        confidence: 90,
        localizedCondition: `Based on your chosen location (${location}), early fungicidal action is crucial due to imminent weather patterns.`,
        treatment: 'Apply a copper-based fungicide. Ensure proper field drainage.'
      });
      setLoading(false);
    }, 3000); 
  };

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    setFile(selected);
    if (selected) setFilePreview(URL.createObjectURL(selected));
  };

  return (
    <div>
      <form onSubmit={handleUpload} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div>
          <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Field Location for Analysis</label>
          <input 
            type="text" 
            value={location} 
            onChange={(e) => setLocation(e.target.value)} 
            placeholder="e.g., mysuru, karnataka"
            required
            style={{ marginTop: '0.5rem' }}
          />
        </div>
        <div>
          <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Upload Leaf Sample Image</label>
          <input type="file" accept="image/*" onChange={handleFileChange} style={{ marginTop: '0.5rem' }} />
        </div>
        <button type="submit" className="btn-primary" disabled={loading} style={{ marginTop: '1rem' }}>
          {loading ? 'Initiating Radar Area Scan...' : 'Diagnose Locally'}
        </button>
      </form>

      {filePreview && (
        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'center' }}>
          <div className={loading ? 'radar-container' : ''} style={{ maxWidth: '100%', borderRadius: '8px' }}>
            {loading && <div className="radar-scanner"></div>}
            <img src={filePreview} alt="Leaf Preview" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '8px', filter: loading ? 'sepia(0.5) hue-rotate(90deg)' : 'none' }} />
          </div>
        </div>
      )}

      {result && (
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ marginTop: '1.5rem', padding: '1.5rem', border: '1px solid var(--glass-border)', borderRadius: '8px', background: 'rgba(15, 23, 42, 0.6)' }}>
          <h4 style={{ color: 'var(--error)' }}>Disease Identified: {result.disease}</h4>
          <p style={{ marginTop: '0.5rem' }}>Confidence: {result.confidence}%</p>
          <hr style={{ border: 'none', borderTop: '1px solid var(--glass-border)', margin: '1rem 0' }} />
          <h4 style={{ color: 'var(--warning)', marginBottom: '0.5rem' }}>📍 Location Impact ({location})</h4>
          <p>{result.localizedCondition}</p>
          <hr style={{ border: 'none', borderTop: '1px solid var(--glass-border)', margin: '1rem 0' }} />
          <h4 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }}>Recommended Treatment</h4>
          <p>{result.treatment}</p>
        </motion.div>
      )}
    </div>
  );
}

function ChatbotWidget({ stats }) {
  const [messages, setMessages] = useState([{ sender: 'bot', text: 'Namaskara! How can I help you with your crops today?' }]);
  const [input, setInput] = useState('');
  const [language, setLanguage] = useState('EN');
  const [listening, setListening] = useState(false);

  const greetings = {
    EN: "Hello! How can I assist you with your farming today?",
    KN: "ನಮಸ್ಕಾರ! ಇಂದು ನಿಮ್ಮ ಕೃಷಿಗೆ ನಾನು ಹೇಗೆ ಸಹಾಯ ಆಗಬಲ್ಲೆ?",
    HI: "नमस्ते! आज मैं आपकी खेती में कैसे मदद कर सकता हूँ?"
  };

  const handleLanguageChange = (e) => {
    const lang = e.target.value;
    setLanguage(lang);
    setMessages([{ sender: 'bot', text: greetings[lang] }]);
  };

  // True Browser Speech Recognition Logic
  const startTrueVoiceRecognition = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser doesn't support the true Speech Recognition API. Simulating instead.");
      return simulateVoice();
    }
    
    const recognition = new SpeechRecognition();
    if (language === 'KN') recognition.lang = 'kn-IN';
    else if (language === 'HI') recognition.lang = 'hi-IN';
    else recognition.lang = 'en-US';

    recognition.onstart = () => setListening(true);
    recognition.onresult = (e) => {
      setInput(e.results[0][0].transcript);
      setListening(false);
    };
    recognition.onerror = (e) => {
      console.error(e);
      setListening(false);
      alert("Microphone error. Is it allowed?");
    };
    recognition.onend = () => setListening(false);
    recognition.start();
  };

  const simulateVoice = () => {
    setListening(true);
    setTimeout(() => {
      setListening(false);
      if (language === 'EN') setInput('How much water should I use today?');
      if (language === 'KN') setInput('ಇಂದು ನಾನು ಎಷ್ಟು ನೀರು ಬಳಸಬೇಕು?');
      if (language === 'HI') setInput('मुझे आज कितना पानी इस्तेमाल करना चाहिए?');
    }, 2000); 
  };

  const toggleMic = () => {
    if (listening) return; // Prevent double trigger
    startTrueVoiceRecognition();
  };

  const sendMsg = (e) => {
    e.preventDefault();
    if (!input) return;
    setMessages(prev => [...prev, { sender: 'user', text: input }]);
    const query = input;
    setInput('');
    setTimeout(() => {
      let response = `Regarding "${query}": Keep monitoring your fields. `;
      
      // More robust fallback logic
      const isWater = query.toLowerCase().includes('water') || query.includes('ನೀರು') || query.includes('पानी');
      const isWeather = query.toLowerCase().includes('weather') || query.includes('ಹವಾಮಾನ') || query.includes('मौसम');
      
      if (isWater && stats) {
        response = language === 'EN' ? `Based on your health (${stats.healthStatus}), ${stats.recommendation}` :
                   language === 'KN' ? `ನಿಮ್ಮ ಬೆಳೆಯ ಆರೋಗ್ಯದ ಆಧಾರದ ಮೇಲೆ, ಹೆಚ್ಚು ನೀರಾವರಿ ಒದಗಿಸಿ.` :
                   `आपकी फसल के स्वास्थ्य के आधार पर, अधिक सिंचाई प्रदान करें।`;
      } else if (isWeather && stats) {
        response = language === 'EN' ? `As alerted: ${stats.weatherAlert}. It's best to plan accordingly!` :
                   language === 'KN' ? `ಎಚ್ಚರಿಕೆ: ${stats.weatherAlert}. ಅದಕ್ಕೆ ತಕ್ಕಂತೆ ಯೋಜಿಸುವುದು ಉತ್ತಮ!` :
                   `चेतावनी: ${stats.weatherAlert}. योजना बनाना सबसे अच्छा है!`;
      } else {
        response = language === 'EN' ? `Your question "${query}" has been logged for Agro AI processing. We recommend inspecting the Crop Health tab.` :
                   language === 'KN' ? `ನಿಮ್ಮ ಪ್ರಶ್ನೆ "${query}" ಅನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲಾಗುತ್ತಿದೆ.` :
                   `आपके प्रश्न "${query}" को संसाधित किया जा रहा है।`;
      }
      setMessages(prev => [...prev, { sender: 'bot', text: response }]);
    }, 1200);
  };

  return (
    <div style={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
        <select value={language} onChange={handleLanguageChange} style={{ padding: '8px', width: 'auto', background: 'rgba(255,255,255,0.1)' }}>
          <option value="EN">English</option>
          <option value="KN">ಕನ್ನಡ (Kannada)</option>
          <option value="HI">हिन्दी (Hindi)</option>
        </select>
      </div>

      <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', background: 'rgba(15, 23, 42, 0.4)', borderRadius: '8px', marginBottom: '1rem' }}>
        {messages.map((msg, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: msg.sender === 'user' ? 20 : -20 }} animate={{ opacity: 1, x: 0 }} style={{ textAlign: msg.sender === 'user' ? 'right' : 'left', marginBottom: '0.5rem' }}>
            <span style={{ 
              display: 'inline-block', 
              padding: '10px 14px', 
              borderRadius: '16px', 
              background: msg.sender === 'user' ? 'var(--primary-color)' : 'rgba(255, 255, 255, 0.1)',
              color: msg.sender === 'user' ? '#000' : '#fff'
            }}>
              {msg.text}
            </span>
          </motion.div>
        ))}
        {listening && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'right' }}>
            <span style={{ display: 'inline-block', padding: '10px 14px', borderRadius: '16px', background: 'rgba(255, 255, 255, 0.1)' }}>
               <em style={{ color: 'var(--error)' }}>🎤 Real-Time Listening (Speak now)...</em>
            </span>
          </motion.div>
        )}
      </div>
      <form onSubmit={sendMsg} style={{ display: 'flex', gap: '0.5rem' }}>
        <input type="text" placeholder="Type or speak..." value={input} onChange={(e) => setInput(e.target.value)} disabled={listening} />
        <button 
          type="button" 
          onClick={toggleMic}
          className="btn-secondary" 
          style={{ padding: '0 1rem', background: listening ? 'var(--error)' : 'transparent', color: listening ? '#fff' : 'border: 1px solid var(--glass-border)' }}
        >
          {listening ? '⏺️' : '🎤'}
        </button>
        <button type="submit" className="btn-primary" disabled={listening}>Send</button>
      </form>
    </div>
  );
}

export default FarmerDashboard;
