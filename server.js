const express = require("express");
const app = express();


// PostgreSQL Connection
require("./config/db");

// Redis Connection
require("./config/redis");

// Middleware
app.use(express.json());

// Import Routes
const movieRoutes = require("./routes/movieRoutes");
const seatRoutes = require("./routes/seatRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const userRoutes = require("./routes/userRoutes");
// Use Routes
app.use("/", movieRoutes);
app.use("/", seatRoutes);
app.use("/", bookingRoutes);
app.use("/", userRoutes);
// Home Route
app.get("/", (req, res) => {
    res.json({
        message: "Movie Ticket Booking Backend Running Successfully"
    });
});

// Start Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});