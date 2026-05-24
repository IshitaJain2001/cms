const express = require('express');
const router = express.Router();
const {
  createPrescription,
  getAllPrescriptions,
  getPrescriptionById,
  getPrescriptionsByPatient
} = require('../controllers/prescriptionController');
const { auth, authorize } = require('../middleware/auth');

// All routes require authentication
router.use(auth);

// Create prescription (Doctor only)
router.post('/', authorize('doctor'), createPrescription);

// Get all prescriptions (All authenticated users)
router.get('/', auth, getAllPrescriptions);

// Get prescription by ID (All authenticated users)
router.get('/:id', auth, getPrescriptionById);

// Get prescriptions by patient (All authenticated users)
router.get('/patient/:patientId', auth, getPrescriptionsByPatient);

module.exports = router;
