
const Subject = require("../models/Subject");
const User = require("../models/User");
const Department = require("../models/Department");

// Create Subject
const createSubject = async (req, res) => {
  try {
    const { name, code, department, faculty, semester } = req.body;

    if (!name || !code || !department || !faculty || !semester) {
      return res.status(400).json({
        message: "All subject fields are required"
      });
    }

    const existingDepartment = await Department.findById(department);

    if (!existingDepartment) {
      return res.status(404).json({
        message: "Department not found"
      });
    }

    const existingFaculty = await User.findOne({
      _id: faculty,
      role: "faculty"
    });

    if (!existingFaculty) {
      return res.status(404).json({
        message: "Faculty not found"
      });
    }

    const subject = await Subject.create({
      name,
      code,
      department,
      faculty,
      semester
    });

    res.status(201).json({
      message: "Subject created successfully",
      subject
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Get All Subjects
const getSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find()
      .populate("department", "name code")
      .populate("faculty", "name email");

    res.status(200).json({
      count: subjects.length,
      subjects
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Add Student to Subject
const addStudentToSubject = async (req, res) => {
  try {
    const { studentId } = req.body;

    if (!studentId) {
      return res.status(400).json({
        message: "Student ID is required"
      });
    }

    const subject = await Subject.findById(req.params.subjectId);

    if (!subject) {
      return res.status(404).json({
        message: "Subject not found"
      });
    }

    const student = await User.findOne({
      _id: studentId,
      role: "student"
    });

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    if (subject.students.some(id => id.toString() === studentId)) {
      return res.status(400).json({
        message: "Student already assigned to this subject"
      });
    }

    subject.students.push(student._id);
    await subject.save();

    res.status(200).json({
      message: "Student added to subject successfully",
      subject
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createSubject,
  getSubjects,
  addStudentToSubject
};
