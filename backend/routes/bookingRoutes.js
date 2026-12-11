
const express = require("express");
const router = express.Router();

const {
    createBooking,
    getMyBookings
} = require("../controllers/bookingController");

const { protect } = require("../middleware/authMiddleware");

// Create booking (login required)
router.post("/", protect, createBooking);

// View my bookings (login required)
router.get("/my", protect, getMyBookings);

module.exports = router;
