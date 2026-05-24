const express = require('express');
const router = express.Router();
const {
  generateRevenueAnalytics,
  generateStaffAnalytics,
  generatePatientAnalytics,
  getAllAnalytics,
  getDashboardOverview
} = require('../controllers/analyticsController');
const { auth, authorize } = require('../middleware/auth');

// All routes require authentication
router.use(auth);

// Generate revenue analytics (Super Admin or Clinic Admin)
router.get('/revenue', authorize('superadmin', 'clinicadmin'), generateRevenueAnalytics);

// Generate staff analytics (Super Admin or Clinic Admin)
router.get('/staff', authorize('superadmin', 'clinicadmin'), generateStaffAnalytics);

// Generate patient analytics (Super Admin or Clinic Admin)
router.get('/patient', authorize('superadmin', 'clinicadmin'), generatePatientAnalytics);

// Get all analytics (Super Admin or Clinic Admin)
router.get('/', authorize('superadmin', 'clinicadmin'), getAllAnalytics);

// Get dashboard overview (All authenticated users)
router.get('/dashboard/overview', auth, getDashboardOverview);

module.exports = router;
