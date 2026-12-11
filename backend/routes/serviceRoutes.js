
const express = require("express");
const router = express.Router();

const {
    createService,
    getServices
} = require("../controllers/serviceController");

const { protect } = require("../middleware/authMiddleware");

// Add service (protected)
router.post("/", protect, createService);

// View all available services
router.get("/", getServices);

module.exports = router;
