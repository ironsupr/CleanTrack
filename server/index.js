const express = require('express');
const cors = require('cors');
const path = require('path');
const equipmentRoutes = require('./routes/equipment');

// Initialize App
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/equipment', equipmentRoutes);

// Root Endpoint for checking server status
app.get('/', (req, res) => {
    res.send('CleanTrack API is running');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
