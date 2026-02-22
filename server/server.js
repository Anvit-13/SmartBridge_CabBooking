const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./db/config");

// Import Routes
const userRoutes = require("./routes/userRoutes");
const carRoutes = require("./routes/carRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Database Connection (keep commented until MongoDB is ready)
// connectDB();

// Base Route (Health Check)
app.get("/", (req, res) => {
  res.send("Cab Booking Backend API Running 🚀");
});

// Register Route Files (VERY IMPORTANT - As per architecture)
app.use("/api/users", userRoutes);
app.use("/api/cars", carRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/admin", adminRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});