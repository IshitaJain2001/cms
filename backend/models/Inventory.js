const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  clinic: { type: mongoose.Schema.Types.ObjectId, ref: 'Clinic', required: true },
  name: { type: String, required: true },
  quantity: { type: Number, required: true },
  type: { type: String, enum: ['medicine', 'test'], required: true },
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

module.exports = mongoose.model('Inventory', inventorySchema);
