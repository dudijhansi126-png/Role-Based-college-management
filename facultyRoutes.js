
const express = require("express");
const router = express.Router();

const {
  getAssignedSubjects,
  getSubjectStudents,
  markAttendance,
  getSubjectAttendance
} = require("../controllers/facultyController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.use(protect, authorizeRoles("faculty"));

router.get("/subjects", getAssignedSubjects);
router.get("/subjects/:subjectId/students", getSubjectStudents);
router.post("/attendance", markAttendance);

// View attendance by subject
router.get("/attendance/:subjectId", getSubjectAttendance);

module.exports = router;
