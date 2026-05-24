const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
} = require('../controllers/userController');
const { auth, authorize } = require('../middleware/auth');

// All routes require authentication
router.use(auth);

// Get all users (Super Admin or Clinic Admin)
router.get('/', authorize('superadmin', 'clinicadmin'), getAllUsers);

// Create user (Super Admin or Clinic Admin)
router.post('/', authorize('superadmin', 'clinicadmin'), createUser);

// Get user by ID (Super Admin or Clinic Admin)
router.get('/:id', authorize('superadmin', 'clinicadmin'), getUserById);

// Update user (Super Admin or Clinic Admin)
router.put('/:id', authorize('superadmin', 'clinicadmin'), updateUser);

// Delete user (Super Admin or Clinic Admin)
router.delete('/:id', authorize('superadmin', 'clinicadmin'), deleteUser);

module.exports = router;
