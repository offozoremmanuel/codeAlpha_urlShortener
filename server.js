const express = require('express');
require('dotenv').config();
require('./config/database');
const connectDB = require('./config/database');
const urlRoutes = require('./routes/urlrouter');

// Load environment variables


// Connect to MongoDB

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Mount Routes
app.use('/', urlRoutes);

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});