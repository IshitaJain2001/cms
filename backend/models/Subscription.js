const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema({
  clinic: { type: mongoose.Schema.Types.ObjectId, ref: 'Clinic', required: true },
  plan: { type: String, required: true }, // e.g., Basic, Pro, Enterprise
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  isActive: { type: Boolean, default: true },
  amount: { type: Number, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Subscription', subscriptionSchema);
