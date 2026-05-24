const Analytics = require('../models/Analytics');
const Clinic = require('../models/Clinic');
const User = require('../models/User');
const Patient = require('../models/Patient');
const Appointment = require('../models/Appointment');
const Subscription = require('../models/Subscription');

// Generate Revenue Analytics
const generateRevenueAnalytics = async (req, res) => {
  try {
    const { clinicId, startDate, endDate } = req.query;

    let clinics = [];
    if (req.user.role === 'superadmin') {
      if (clinicId) {
        clinics = await Clinic.find({ _id: clinicId });
      } else {
        clinics = await Clinic.find();
      }
    } else {
      clinics = await Clinic.find({ _id: req.user.clinic });
    }

    const analytics = [];

    for (const clinic of clinics) {
      const subscriptions = await Subscription.find({
        clinic: clinic._id,
        ...(startDate && { startDate: { $gte: new Date(startDate) } }),
        ...(endDate && { endDate: { $lte: new Date(endDate) } })
      });

      const totalRevenue = subscriptions.reduce((sum, sub) => sum + sub.amount, 0);

      analytics.push({
        clinic: clinic.name,
        clinicId: clinic._id,
        totalRevenue,
        subscriptionCount: subscriptions.length,
        subscriptions
      });
    }

    // Save to analytics collection
    for (const data of analytics) {
      await Analytics.create({
        clinic: data.clinicId,
        type: 'revenue',
        data: data,
        date: new Date()
      });
    }

    res.json(analytics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Generate Staff Analytics
const generateStaffAnalytics = async (req, res) => {
  try {
    const { clinicId } = req.query;

    let clinics = [];
    if (req.user.role === 'superadmin') {
      if (clinicId) {
        clinics = await Clinic.find({ _id: clinicId });
      } else {
        clinics = await Clinic.find();
      }
    } else {
      clinics = await Clinic.find({ _id: req.user.clinic });
    }

    const analytics = [];

    for (const clinic of clinics) {
      const staff = await User.find({ clinic: clinic._id, isActive: true });

      const staffByRole = {
        doctor: staff.filter(s => s.role === 'doctor').length,
        receptionist: staff.filter(s => s.role === 'receptionist').length,
        pharmacist: staff.filter(s => s.role === 'pharmacist').length,
        labtech: staff.filter(s => s.role === 'labtech').length,
        clinicadmin: staff.filter(s => s.role === 'clinicadmin').length
      };

      analytics.push({
        clinic: clinic.name,
        clinicId: clinic._id,
        totalStaff: staff.length,
        staffByRole
      });
    }

    // Save to analytics collection
    for (const data of analytics) {
      await Analytics.create({
        clinic: data.clinicId,
        type: 'staff',
        data: data,
        date: new Date()
      });
    }

    res.json(analytics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Generate Patient Analytics
const generatePatientAnalytics = async (req, res) => {
  try {
    const { clinicId, startDate, endDate } = req.query;

    let clinics = [];
    if (req.user.role === 'superadmin') {
      if (clinicId) {
        clinics = await Clinic.find({ _id: clinicId });
      } else {
        clinics = await Clinic.find();
      }
    } else {
      clinics = await Clinic.find({ _id: req.user.clinic });
    }

    const analytics = [];

    for (const clinic of clinics) {
      const patients = await Patient.find({
        clinic: clinic._id,
        ...(startDate && { createdAt: { $gte: new Date(startDate) } }),
        ...(endDate && { createdAt: { $lte: new Date(endDate) } })
      });

      const appointments = await Appointment.find({
        clinic: clinic._id,
        ...(startDate && { date: { $gte: new Date(startDate) } }),
        ...(endDate && { date: { $lte: new Date(endDate) } })
      });

      analytics.push({
        clinic: clinic.name,
        clinicId: clinic._id,
        totalPatients: patients.length,
        totalAppointments: appointments.length,
        completedAppointments: appointments.filter(a => a.status === 'completed').length,
        cancelledAppointments: appointments.filter(a => a.status === 'cancelled').length,
        bookedAppointments: appointments.filter(a => a.status === 'booked').length
      });
    }

    // Save to analytics collection
    for (const data of analytics) {
      await Analytics.create({
        clinic: data.clinicId,
        type: 'patient',
        data: data,
        date: new Date()
      });
    }

    res.json(analytics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Analytics
const getAllAnalytics = async (req, res) => {
  try {
    let analytics;

    if (req.user.role === 'superadmin') {
      analytics = await Analytics.find()
        .populate('clinic')
        .sort({ date: -1 })
        .limit(100);
    } else {
      analytics = await Analytics.find({ clinic: req.user.clinic })
        .sort({ date: -1 })
        .limit(100);
    }

    res.json(analytics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Dashboard Overview
const getDashboardOverview = async (req, res) => {
  try {
    let overview = {};

    if (req.user.role === 'superadmin') {
      overview.totalClinics = await Clinic.countDocuments();
      overview.totalUsers = await User.countDocuments();
      overview.totalPatients = await Patient.countDocuments();
      overview.totalAppointments = await Appointment.countDocuments();
      overview.totalRevenue = await Subscription.aggregate([
        { $group: { _id: null, total: { $sum: '$amount' } } }
      ]);
    } else {
      overview.totalStaff = await User.countDocuments({ clinic: req.user.clinic });
      overview.totalPatients = await Patient.countDocuments({ clinic: req.user.clinic });
      overview.totalAppointments = await Appointment.countDocuments({ clinic: req.user.clinic });
      overview.todayAppointments = await Appointment.countDocuments({
        clinic: req.user.clinic,
        date: {
          $gte: new Date(new Date().setHours(0, 0, 0, 0)),
          $lt: new Date(new Date().setHours(23, 59, 59, 999))
        }
      });
    }

    res.json(overview);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  generateRevenueAnalytics,
  generateStaffAnalytics,
  generatePatientAnalytics,
  getAllAnalytics,
  getDashboardOverview
};
