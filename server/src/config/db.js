const mongoose = require('mongoose');

/**
 * Establishes a connection to the MongoDB Atlas Cloud Cluster
 */
const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI);
        console.log(`[DATABASE CONNECTED] Cluster host linked: ${conn.connection.host}`);
    } catch (error) {
        console.error(`[DATABASE ERROR] Connection failed: ${error.message}`);
        // Exit process with failure code (1) to prevent the server from running in a broken state
        process.exit(1);
    }
};

module.exports = connectDB;