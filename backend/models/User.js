const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['superadmin', 'clinicadmin', 'receptionist', 'doctor', 'pharmacist', 'labtech'], required: true },
  clinic: { type: mongoose.Schema.Types.ObjectId, ref: 'Clinic' },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
