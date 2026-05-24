const express = require('express');
const router = express.Router();
const {
  registerPatient,
  getAllPatients,
  getPatientById,
  updatePatient,
  deletePatient
} = require('../controllers/patientController');
const { auth, authorize } = require('../middleware/auth');

// All routes require authentication
router.use(auth);

// Register patient (Receptionist, Clinic Admin, Super Admin)
router.post('/', authorize('receptionist', 'clinicadmin', 'superadmin'), registerPatient);

// Get all patients (All authenticated users)
router.get('/', auth, getAllPatients);

// Get patient by ID (All authenticated users)
router.get('/:id', auth, getPatientById);

// Update patient (Receptionist, Clinic Admin, Super Admin)
router.put('/:id', authorize('receptionist', 'clinicadmin', 'superadmin'), updatePatient);

// Delete patient (Clinic Admin, Super Admin)
router.delete('/:id', authorize('clinicadmin', 'superadmin'), deletePatient);

module.exports = router;
