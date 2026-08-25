const Booking = require("../models/Booking");

exports.bookSlot = async (req, res) => {
    const { username, slotNumber, vehicle } = req.body;

    const existing = await Booking.findOne({ slotNumber });

    if(existing){
        return res.json({ message: "Slot already booked" });
    }

    const booking = new Booking({ username, slotNumber, vehicle });
    await booking.save();

    res.json({ message: "Slot booked successfully" });
};

exports.getHistory = async (req, res) => {
    const bookings = await Booking.find();
    res.json(bookings);
};