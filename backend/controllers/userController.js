const User = require('../models/User');
const bcrypt = require('bcryptjs');

// Get All Users (Super Admin or Clinic Admin)
const getAllUsers = async (req, res) => {
  try {
    let users;
    
    if (req.user.role === 'superadmin') {
      users = await User.find().select('-password').populate('clinic').sort({ createdAt: -1 });
    } else {
      users = await User.find({ clinic: req.user.clinic }).select('-password').sort({ createdAt: -1 });
    }
    
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get User by ID
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password').populate('clinic');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check authorization
    if (req.user.role !== 'superadmin' && user.clinic?.toString() !== req.user.clinic?.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create User (Clinic Admin or Super Admin)
const createUser = async (req, res) => {
  try {
    const { name, email, password, role, clinic } = req.body;

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Validate clinic assignment
    if (req.user.role === 'clinicadmin') {
      if (clinic && clinic.toString() !== req.user.clinic?.toString()) {
        return res.status(403).json({ message: 'Can only add users to your clinic' });
      }
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      clinic: req.user.role === 'superadmin' ? clinic : req.user.clinic
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      clinic: user.clinic
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update User
const updateUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check authorization
    if (req.user.role !== 'superadmin' && user.clinic?.toString() !== req.user.clinic?.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { name, email, role, isActive, password } = req.body;

    if (name) user.name = name;
    if (email) user.email = email;
    if (role && req.user.role === 'superadmin') user.role = role;
    if (isActive !== undefined) user.isActive = isActive;
    if (password) user.password = await bcrypt.hash(password, 10);

    await user.save();

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      clinic: user.clinic,
      isActive: user.isActive
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete User
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check authorization
    if (req.user.role !== 'superadmin' && user.clinic?.toString() !== req.user.clinic?.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};
