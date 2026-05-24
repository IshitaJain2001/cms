const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema({
  clinic: { type: mongoose.Schema.Types.ObjectId, ref: 'Clinic' },
  type: { type: String, enum: ['revenue', 'staff', 'patient'], required: true },
  data: { type: mongoose.Schema.Types.Mixed },
  date: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('Analytics', analyticsSchema);
