require('dotenv').config();;


const express = require('express');
const authRoutes = require('./routes/routes.js');
const connectDB = require('./database/database');

const PORT = process.env.PORT || 5000;
const app = express();

// Middleware
app.use(express.json());
app.use('/uploads', express.static('uploads')); // to serve images
app.use(express.urlencoded({ extended: true }));

const cors = require('cors');
app.use(cors());




// Routes
app.use('/api/auth', authRoutes);
app.get('/', (req, res) => {
    res.send("hello app");
});

// Connect to DB and start server only if successful
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`✔ Server listening on port ${PORT}`);
    });
});
