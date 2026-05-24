const express = require('express');
const router = express.Router();
const {
  bookAppointment,
  getAllAppointments,
  getAppointmentById,
  updateAppointment,
  cancelAppointment,
  getDoctorSlots
} = require('../controllers/appointmentController');
const { auth, authorize } = require('../middleware/auth');

// All routes require authentication
router.use(auth);

// Book appointment (Receptionist)
router.post('/', authorize('receptionist'), bookAppointment);

// Get all appointments (All authenticated users)
router.get('/', auth, getAllAppointments);

// Get doctor slots (Receptionist)
router.get('/slots', authorize('receptionist'), getDoctorSlots);

// Get appointment by ID (All authenticated users)
router.get('/:id', auth, getAppointmentById);

// Update appointment (Receptionist, Doctor)
router.put('/:id', authorize('receptionist', 'doctor'), updateAppointment);

// Cancel appointment (Receptionist, Doctor, Clinic Admin, Super Admin)
router.patch('/:id/cancel', authorize('receptionist', 'doctor', 'clinicadmin', 'superadmin'), cancelAppointment);

module.exports = router;
