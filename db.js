const mongoose = require('mongoose');
require('dotenv').config();

// Define the MongoDB connection URL
const mongoURL = process.env.MONGODB_URL_LOCAL

// const mongoURL = process.env.MONGODB_URL;

// Setup MongoDB Connection
mongoose.connect(mongoURL, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}) 
mongoose.connect(mongoURL)


// Get the default connection
// Mongoose maintains a default connection Object representing the MongoDB connection
const db = mongoose.connection;

db.on('connected', () => {
    console.log('Connected to MongoDB Server')
})

db.on('error', (err) => {
    console.log('MongoDB Connection Error', err)
})

db.on('disconnected', () => {
    console.log('MongoDB Dis-Connected')
})

// Export DataBase Connection:
module.exports = db