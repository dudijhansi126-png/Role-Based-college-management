
const Department = require("../models/Department");

// Create Department
const createDepartment = async (req, res) => {
  try {
    const { name, code, description } = req.body || {};

    if (!name || !code) {
      return res.status(400).json({
        message: "Department name and code are required"
      });
    }

    const existingDepartment = await Department.findOne({
      code: code.toUpperCase()
    });

    if (existingDepartment) {
      return res.status(409).json({
        message: "Department code already exists"
      });
    }

    const department = await Department.create({
      name,
      code,
      description
    });

    res.status(201).json({
      message: "Department created successfully",
      department
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Department code already exists"
      });
    }

    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};

// Get All Departments
const getDepartments = async (req, res) => {
  try {
    const departments = await Department.find();

    res.status(200).json({
      count: departments.length,
      departments
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};

module.exports = {
  createDepartment,
  getDepartments
};
