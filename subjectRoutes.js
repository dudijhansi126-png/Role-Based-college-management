const express = require("express");
const router = express.Router();

const {
  createSubject,
  getSubjects,
  addStudentToSubject
} = require("../controllers/subjectController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.use(protect, authorizeRoles("admin"));

router.post("/", createSubject);
router.get("/", getSubjects);
router.post("/:subjectId/students", addStudentToSubject);

module.exports = router;