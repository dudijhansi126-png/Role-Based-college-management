
const Subject = require("../models/Subject");
const Attendance = require("../models/Attendance");

// View assigned subjects
const getAssignedSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find({
      faculty: req.user.id
    }).populate("students", "name email");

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

// View students enrolled in a subject
const getSubjectStudents = async (req, res) => {
  try {
    const subject = await Subject.findOne({
      _id: req.params.subjectId,
      faculty: req.user.id
    }).populate("students", "name email");

    if (!subject) {
      return res.status(404).json({
        message: "Subject not found or not assigned to you"
      });
    }

    res.status(200).json({
      subject: subject.name,
      students: subject.students
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};

// Mark student attendance
const markAttendance = async (req, res) => {
  try {
    const { studentId, subjectId, date, status } = req.body;

    if (!studentId || !subjectId || !date || !status) {
      return res.status(400).json({
        message: "All attendance fields are required"
      });
    }

    if (!["present", "absent"].includes(status)) {
      return res.status(400).json({
        message: "Status must be present or absent"
      });
    }

    const subject = await Subject.findOne({
      _id: subjectId,
      faculty: req.user.id,
      students: studentId
    });

    if (!subject) {
      return res.status(403).json({
        message: "You are not assigned to this student or subject"
      });
    }

    const attendance = await Attendance.findOneAndUpdate(
      { student: studentId, subject: subjectId, date },
      {
        student: studentId,
        subject: subjectId,
        date,
        status,
        markedBy: req.user.id
      },
      {
        new: true,
        upsert: true,
        runValidators: true
      }
    );

    res.status(200).json({
      message: "Attendance marked successfully",
      attendance
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};

// View attendance for an assigned subject
const getSubjectAttendance = async (req, res) => {
  try {
    const subject = await Subject.findOne({
      _id: req.params.subjectId,
      faculty: req.user.id
    });

    if (!subject) {
      return res.status(404).json({
        message: "Subject not found or not assigned to you"
      });
    }

    const attendance = await Attendance.find({
      subject: subject._id
    }).populate("student", "name email");

    res.status(200).json({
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
  getAssignedSubjects,
  getSubjectStudents,
  markAttendance,
  getSubjectAttendance
};
