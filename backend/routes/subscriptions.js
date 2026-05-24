const express = require('express');
const router = express.Router();
const {
  createSubscription,
  getAllSubscriptions,
  getSubscriptionById,
  updateSubscription,
  checkSubscriptionStatus
} = require('../controllers/subscriptionController');
const { auth, authorize } = require('../middleware/auth');

// All routes require authentication
router.use(auth);

// Create subscription (Super Admin only)
router.post('/', authorize('superadmin'), createSubscription);

// Get all subscriptions (Super Admin or Clinic Admin)
router.get('/', authorize('superadmin', 'clinicadmin'), getAllSubscriptions);

// Get subscription by ID (Super Admin or Clinic Admin)
router.get('/:id', authorize('superadmin', 'clinicadmin'), getSubscriptionById);

// Update subscription (Super Admin only)
router.put('/:id', authorize('superadmin'), updateSubscription);

// Check subscription status (All authenticated users)
router.get('/check/status', auth, checkSubscriptionStatus);

module.exports = router;
