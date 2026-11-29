
const User = require("../models/User");
const Subject = require("../models/Subject");
const Attendance = require("../models/Attendance");

// View own profile
const getMyProfile = async (req, res) => {
  try {
    const student = await User.findById(req.user.id)
      .select("-password");

    if (!student || student.role !== "student") {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.status(200).json({
      student
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};

// View enrolled subjects
const getMySubjects = async (req, res) => {
  try {
    const subjects = await Subject.find({
      students: req.user.id
    });

    res.status(200).json({
      count: subjects.length,
      subjects
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};

// View own attendance
const getMyAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find({
      student: req.user.id
    }).populate("subject", "name code");

    res.status(200).json({
      count: attendance.length,
      attendance
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};

module.exports = {
  getMyProfile,
  getMySubjects,
  getMyAttendance
};
