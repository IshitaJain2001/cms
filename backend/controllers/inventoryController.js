const Inventory = require('../models/Inventory');

// Add Inventory Item
const addInventoryItem = async (req, res) => {
  try {
    const { name, quantity, type } = req.body;

    const item = await Inventory.create({
      clinic: req.user.clinic,
      name,
      quantity,
      type,
      updatedBy: req.user._id
    });

    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Inventory
const getAllInventory = async (req, res) => {
  try {
    let inventory;

    if (req.user.role === 'superadmin') {
      inventory = await Inventory.find()
        .populate('clinic')
        .populate('updatedBy', 'name email')
        .sort({ createdAt: -1 });
    } else {
      inventory = await Inventory.find({ clinic: req.user.clinic })
        .populate('updatedBy', 'name email')
        .sort({ createdAt: -1 });
    }

    res.json(inventory);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Inventory by Type
const getInventoryByType = async (req, res) => {
  try {
    const { type } = req.params;

    let inventory;

    if (req.user.role === 'superadmin') {
      inventory = await Inventory.find({ type })
        .populate('clinic')
        .populate('updatedBy', 'name email')
        .sort({ createdAt: -1 });
    } else {
      inventory = await Inventory.find({ clinic: req.user.clinic, type })
        .populate('updatedBy', 'name email')
        .sort({ createdAt: -1 });
    }

    res.json(inventory);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Inventory Item
const updateInventoryItem = async (req, res) => {
  try {
    const item = await Inventory.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: 'Inventory item not found' });
    }

    // Check authorization
    if (req.user.role !== 'superadmin' && item.clinic?.toString() !== req.user.clinic?.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { name, quantity } = req.body;

    if (name) item.name = name;
    if (quantity !== undefined) item.quantity = quantity;
    item.updatedBy = req.user._id;

    await item.save();
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Inventory Item
const deleteInventoryItem = async (req, res) => {
  try {
    const item = await Inventory.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: 'Inventory item not found' });
    }

    // Check authorization
    if (req.user.role !== 'superadmin' && item.clinic?.toString() !== req.user.clinic?.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Inventory.findByIdAndDelete(req.params.id);
    res.json({ message: 'Inventory item deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Dispense Medicine (Pharmacist only)
const dispenseMedicine = async (req, res) => {
  try {
    const { prescriptionId, medicines } = req.body;

    // Update inventory for each medicine
    for (const med of medicines) {
      const inventoryItem = await Inventory.findOne({
        clinic: req.user.clinic,
        name: med.name,
        type: 'medicine'
      });

      if (inventoryItem) {
        inventoryItem.quantity -= med.quantity;
        inventoryItem.updatedBy = req.user._id;
        await inventoryItem.save();
      }
    }

    res.json({ message: 'Medicines dispensed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addInventoryItem,
  getAllInventory,
  getInventoryByType,
  updateInventoryItem,
  deleteInventoryItem,
  dispenseMedicine
};
