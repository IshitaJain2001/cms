const express = require('express');
const router = express.Router();
const {
  createClinic,
  getAllClinics,
  getClinicById,
  updateClinic,
  deleteClinic,
  getClinicStaff
} = require('../controllers/clinicController');
const { auth, authorize } = require('../middleware/auth');

// Public route - Get all clinics (for registration)
router.get('/', getAllClinics);

// All other routes require authentication
router.use(auth);

// Super Admin only routes
router.post('/', authorize('superadmin'), createClinic);
router.delete('/:id', authorize('superadmin'), deleteClinic);

// Get clinic by ID (Super Admin or Clinic Admin)
router.get('/:id', authorize('superadmin', 'clinicadmin'), getClinicById);

// Update clinic (Super Admin or Clinic Admin)
router.put('/:id', authorize('superadmin', 'clinicadmin'), updateClinic);

// Get clinic staff (Super Admin or Clinic Admin)
router.get('/:id/staff', authorize('superadmin', 'clinicadmin'), getClinicStaff);

module.exports = router;
