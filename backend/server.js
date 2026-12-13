const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Mock user store
const users = [];

// Base route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to AgroSphere API' });
});

// Mock Auth routes
app.post('/api/auth/register', (req, res) => {
  const { name, email, password, role } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
  const user = { id: users.length + 1, name, email, role: role || 'farmer' };
  users.push(user);
  res.status(201).json({ message: 'User registered', user, token: 'mock-jwt-token-xyz' });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email) || { id: 1, name: 'Test Farmer', email, role: 'farmer' };
  res.json({ message: 'Login successful', user, token: 'mock-jwt-token-xyz' });
});

// Mock API for Crop Dashboard
app.get('/api/farmer/stats', (req, res) => {
  // Simulate AI/Satellite data
  res.json({
    ndvi: 0.72,
    healthStatus: 'Good',
    recommendation: 'Optimal conditions. Monitor soil moisture next week.',
    weatherAlert: 'Light rain expected tomorrow.'
  });
});

app.post('/api/ai/diagnose', (req, res) => {
  // Mock image upload endpoint
  setTimeout(() => {
    res.json({
      disease: 'Leaf Blight',
      confidence: 0.89,
      treatment: 'Apply fungicides early morning. Ensure proper drainage.'
    });
  }, 1500); // simulate delay
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
