const Clinic = require('../models/Clinic');
const Subscription = require('../models/Subscription');
const User = require('../models/User');
const Analytics = require('../models/Analytics');

// Create Clinic (Super Admin only)
const createClinic = async (req, res) => {
  try {
    const { name, address, subscriptionPlan, startDate, endDate, amount } = req.body;

    // Create clinic first
    const clinic = await Clinic.create({
      name,
      address,
      isActive: true
    });

    // Create subscription with clinic reference
    const subscription = await Subscription.create({
      clinic: clinic._id,
      plan: subscriptionPlan,
      startDate,
      endDate,
      amount,
      isActive: true
    });

    // Update clinic with subscription reference
    clinic.subscription = subscription._id;
    await clinic.save();

    res.status(201).json(clinic);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Clinics (Super Admin only)
const getAllClinics = async (req, res) => {
  try {
    const clinics = await Clinic.find()
      .populate('subscription')
      .populate('subscription.clinic')
      .sort({ createdAt: -1 });
    res.json(clinics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Clinic by ID
const getClinicById = async (req, res) => {
  try {
    const clinic = await Clinic.findById(req.params.id)
      .populate('subscription')
      .populate('subscription.clinic');

    if (!clinic) {
      return res.status(404).json({ message: 'Clinic not found' });
    }

    res.json(clinic);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Clinic
const updateClinic = async (req, res) => {
  try {
    const clinic = await Clinic.findById(req.params.id);

    if (!clinic) {
      return res.status(404).json({ message: 'Clinic not found' });
    }

    const { name, address, isActive } = req.body;

    if (name) clinic.name = name;
    if (address) clinic.address = address;
    if (isActive !== undefined) clinic.isActive = isActive;

    await clinic.save();
    res.json(clinic);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Clinic
const deleteClinic = async (req, res) => {
  try {
    const clinic = await Clinic.findById(req.params.id);

    if (!clinic) {
      return res.status(404).json({ message: 'Clinic not found' });
    }

    // Delete associated subscription
    if (clinic.subscription) {
      await Subscription.findByIdAndDelete(clinic.subscription);
    }

    await Clinic.findByIdAndDelete(req.params.id);
    res.json({ message: 'Clinic deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Clinic Staff
const getClinicStaff = async (req, res) => {
  try {
    const staff = await User.find({ clinic: req.params.id })
      .select('-password')
      .sort({ createdAt: -1 });
    res.json(staff);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createClinic,
  getAllClinics,
  getClinicById,
  updateClinic,
  deleteClinic,
  getClinicStaff
};
