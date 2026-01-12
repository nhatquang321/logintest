const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static(path.join(__dirname, '../public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.get('/register', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/register.html'));
});

// API endpoint for login
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  
  // Basic validation
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }
  
  // TODO: Implement actual authentication logic
  // This is a placeholder response
  res.json({ 
    success: true, 
    message: 'Login successful',
    user: { email }
  });
});

// API endpoint for registration
app.post('/api/register', (req, res) => {
  const { email, password, confirmPassword } = req.body;
  
  // Basic validation
  if (!email || !password || !confirmPassword) {
    return res.status(400).json({ error: 'All fields required' });
  }
  
  if (password !== confirmPassword) {
    return res.status(400).json({ error: 'Passwords do not match' });
  }
  
  // TODO: Implement actual user registration logic
  // This is a placeholder response
  res.json({ 
    success: true, 
    message: 'Registration successful',
    user: { email }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
