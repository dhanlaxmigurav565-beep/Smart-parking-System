const express = require("express");
const router = express.Router();
const parking = require("../controllers/parkingController");

router.get("/slots", parking.getSlots);
router.post("/createSlots", parking.createSlots);

module.exports = router;