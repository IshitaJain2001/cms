const express = require('express');
const router = express.Router();
const {
  addInventoryItem,
  getAllInventory,
  getInventoryByType,
  updateInventoryItem,
  deleteInventoryItem,
  dispenseMedicine
} = require('../controllers/inventoryController');
const { auth, authorize } = require('../middleware/auth');

// All routes require authentication
router.use(auth);

// Add inventory item (Pharmacist, Lab Tech, Clinic Admin)
router.post('/', authorize('pharmacist', 'labtech', 'clinicadmin'), addInventoryItem);

// Get all inventory (All authenticated users)
router.get('/', auth, getAllInventory);

// Get inventory by type (Pharmacist, Lab Tech, Clinic Admin)
router.get('/type/:type', authorize('pharmacist', 'labtech', 'clinicadmin'), getInventoryByType);

// Update inventory item (Pharmacist, Lab Tech, Clinic Admin)
router.put('/:id', authorize('pharmacist', 'labtech', 'clinicadmin'), updateInventoryItem);

// Delete inventory item (Pharmacist, Lab Tech, Clinic Admin)
router.delete('/:id', authorize('pharmacist', 'labtech', 'clinicadmin'), deleteInventoryItem);

// Dispense medicine (Pharmacist only)
router.post('/dispense', authorize('pharmacist'), dispenseMedicine);

module.exports = router;
