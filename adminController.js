
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// Create Student or Faculty
const createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    if (!["student", "faculty"].includes(role)) {
      return res.status(400).json({
        message: "Role must be student or faculty"
      });
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase()
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role
    });

    res.status(201).json({
      message: "User created successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Email already exists"
      });
    }

    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};

// Get All Users
const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    res.status(200).json({
      count: users.length,
      users
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};

// Update User
const updateUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (role && !["student", "faculty"].includes(role)) {
      return res.status(400).json({
        message: "Role must be student or faculty"
      });
    }

    const userToUpdate = await User.findById(req.params.id);

    if (!userToUpdate || userToUpdate.role === "admin") {
      return res.status(404).json({
        message: "User not found"
      });
    }

    if (email) userToUpdate.email = email.toLowerCase();
    if (name) userToUpdate.name = name;
    if (role) userToUpdate.role = role;

    if (password) {
      userToUpdate.password = await bcrypt.hash(password, 10);
    }

    await userToUpdate.save();

    res.status(200).json({
      message: "User updated successfully",
      user: {
        id: userToUpdate._id,
        name: userToUpdate.name,
        email: userToUpdate.email,
        role: userToUpdate.role
      }
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Email already exists"
      });
    }

    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};

// Update User Role
const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;

    if (!["student", "faculty"].includes(role)) {
      return res.status(400).json({
        message: "Role must be student or faculty"
      });
    }

    const user = await User.findById(req.params.id);

    if (!user || user.role === "admin") {
      return res.status(404).json({
        message: "User not found"
      });
    }

    user.role = role;
    await user.save();

    res.status(200).json({
      message: "User role updated successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};

// Delete User
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user || user.role === "admin") {
      return res.status(404).json({
        message: "User not found"
      });
    }

    await User.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "User deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};

module.exports = {
  createUser,
  getUsers,
  updateUser,
  updateUserRole,
  deleteUser
};

