
const express = require("express");
const router = express.Router();

const {
  getMyProfile,
  getMySubjects,
  getMyAttendance
} = require("../controllers/studentController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.use(protect, authorizeRoles("student"));

router.get("/profile", getMyProfile);
router.get("/subjects", getMySubjects);
router.get("/attendance", getMyAttendance);

module.exports = router;