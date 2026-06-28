// 1. Core External Dependencies
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./src/config/db'); // <-- IMPORT YOUR DATABASE LAYER

// 2. Initialize Environment Variables
dotenv.config();

// 3. Connect to Database
connectDB(); // <-- TRIGGER THE CONNECTION AT LAUNCH

// 4. Instantiate Application Server Engine
const app = express();
const PORT = process.env.PORT || 5000;

// 5. Global Interceptor Middlewares
app.use(cors());
app.use(express.json());

// 6. Base System Health Check Route
app.get('/health', (req, res) => {
    res.status(200).json({ 
        status: 'healthy', 
        message: 'Spotify Clone API Engine running cleanly.' 
    });
});

// 7. Bootstrap HTTP Server Listener
app.listen(PORT, () => {
    console.log(`[SERVER RUNNING] Architecture online on port: ${PORT}`);
});