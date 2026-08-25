const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

// Controllers
const bookingController = require("./controllers/bookingController");
const parkingController = require("./controllers/parkingController");
const { register } = require("./controllers/userController"); // ✅ ADD THIS

// Routes
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

/* ROUTES */

// ✅ User routes (LOGIN via /api/users/login)
app.use("/api/users", userRoutes);

// ✅ ADD REGISTER ROUTE (for /register)
app.post("/register", register);

// ✅ Booking routes
app.post("/book", bookingController.bookSlot);
app.get("/history", bookingController.getHistory);

// ✅ Parking routes
app.get("/slots", parkingController.getSlots);

/* SERVER */
app.listen(5000, () => {
    console.log("🚀 Server running on port 5000");
});
