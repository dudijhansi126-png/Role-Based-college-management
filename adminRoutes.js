
const express = require("express");
const router = express.Router();

const {
  createUser,
  getUsers,
  updateUser,
  updateUserRole,
  deleteUser
} = require("../controllers/adminController");

const {
  createDepartment,
  getDepartments
} = require("../controllers/departmentController");

const {
  createSubject,
  getSubjects
} = require("../controllers/subjectController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Admin authentication
router.use(protect, authorizeRoles("admin"));

// User APIs
router.post("/users", createUser);
router.get("/users", getUsers);
router.put("/users/:id", updateUser);
router.patch("/users/:id/role", updateUserRole);
router.delete("/users/:id", deleteUser);

// Department APIs
router.post("/departments", createDepartment);
router.get("/departments", getDepartments);

// Subject APIs
router.post("/subjects", createSubject);
router.get("/subjects", getSubjects);

module.exports = router;
