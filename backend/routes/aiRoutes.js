
const express = require("express");
const router = express.Router();

const { recommendService } = require("../controllers/aiController");
const { protect } = require("../middleware/authMiddleware");

// AI service recommendation (login required)
router.post("/recommend", protect, recommendService);

module.exports = router;
