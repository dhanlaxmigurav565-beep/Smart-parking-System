const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
    username: String,
    slotNumber: Number,
    vehicle: String,
    status: {
        type: String,
        default: "Booked"
    }
});

module.exports = mongoose.model("Booking", bookingSchema);