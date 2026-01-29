// require('dotenv').config();
const mongoose = require('mongoose');

async function connectDB() {
    try {
        const uri = process.env.DATABASE_PATH;
        await mongoose.connect(uri);
        console.log("✔ Database Connected");
    } catch (err) {
        console.log("❌ Error connecting to database:", err.message);
        process.exit(1); // Exit the app if DB connection fails
    }
}

module.exports = connectDB;
