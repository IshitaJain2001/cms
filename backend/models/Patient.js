const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String },
  phone: { type: String },
  dob: { type: Date },
  gender: { type: String },
  address: { type: String },
  clinic: { type: mongoose.Schema.Types.ObjectId, ref: 'Clinic', required: true },
  registeredBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

module.exports = mongoose.model('Patient', patientSchema);
