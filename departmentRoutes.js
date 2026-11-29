const express = require("express");
const router = express.Router();

const {
  createDepartment,
  getDepartments
} = require("../controllers/departmentController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.use(protect, authorizeRoles("admin"));

router.post("/", createDepartment);
router.get("/", getDepartments);

module.exports = router;