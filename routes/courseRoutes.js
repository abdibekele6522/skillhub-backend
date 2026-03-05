const express = require("express");
const router = express.Router();

const { protect, instructorOnly } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const { createCourse } = require("../controllers/courseController");

router.post(
  "/",
  protect,
  instructorOnly,
  upload.single("thumbnail"),
  createCourse
);

module.exports = router;