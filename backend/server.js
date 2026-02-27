// backend/server.js
require("dotenv").config();
const connectDB = require("./src/config/db");
const app = require("./src/app");

// Connect to MongoDB
connectDB();

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`UmojaAgri running on port ${PORT}`));