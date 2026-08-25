const mongoose = require("mongoose");

const slotSchema = new mongoose.Schema({
    slotNumber: Number,
    isBooked: {
        type: Boolean,
        default: false
    }
});

module.exports = mongoose.model("ParkingSlot", slotSchema);