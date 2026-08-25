const ParkingSlot = require("../models/ParkingSlot");

exports.getSlots = async (req, res) => {
    const slots = await ParkingSlot.find();
    res.json(slots);
};