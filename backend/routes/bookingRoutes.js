const express = require("express");
const router = express.Router();
const booking = require("../controllers/bookingController");

router.post("/book", booking.bookSlot);
router.get("/history", booking.getHistory);
router.delete("/delete/:slotNumber", booking.deleteBooking);

module.exports = router;