const Prescription = require('../models/Prescription');
const Appointment = require('../models/Appointment');

// Create Prescription (Doctor only)
const createPrescription = async (req, res) => {
  try {
    const { appointment, medicines, tests, diagnosis } = req.body;

    // Verify appointment exists
    const appointmentExists = await Appointment.findById(appointment);
    if (!appointmentExists) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Check if doctor is authorized
    if (appointmentExists.doctor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to prescribe for this appointment' });
    }

    const prescription = await Prescription.create({
      appointment,
      doctor: req.user._id,
      patient: appointmentExists.patient,
      medicines,
      tests,
      diagnosis
    });

    // Update appointment status to completed
    appointmentExists.status = 'completed';
    await appointmentExists.save();

    res.status(201).json(await prescription.populate(['patient', 'doctor']));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Prescriptions
const getAllPrescriptions = async (req, res) => {
  try {
    let prescriptions;

    if (req.user.role === 'superadmin') {
      prescriptions = await Prescription.find()
        .populate('patient')
        .populate('doctor', 'name email')
        .populate('appointment')
        .sort({ createdAt: -1 });
    } else if (req.user.role === 'pharmacist' || req.user.role === 'labtech') {
      prescriptions = await Prescription.find({ clinic: req.user.clinic })
        .populate('patient')
        .populate('doctor', 'name email')
        .populate('appointment')
        .sort({ createdAt: -1 });
    } else if (req.user.role === 'doctor') {
      prescriptions = await Prescription.find({ doctor: req.user._id })
        .populate('patient')
        .populate('doctor', 'name email')
        .populate('appointment')
        .sort({ createdAt: -1 });
    } else {
      prescriptions = await Prescription.find({ clinic: req.user.clinic })
        .populate('patient')
        .populate('doctor', 'name email')
        .populate('appointment')
        .sort({ createdAt: -1 });
    }

    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Prescription by ID
const getPrescriptionById = async (req, res) => {
  try {
    const prescription = await Prescription.findById(req.params.id)
      .populate('patient')
      .populate('doctor', 'name email')
      .populate('appointment');

    if (!prescription) {
      return res.status(404).json({ message: 'Prescription not found' });
    }

    res.json(prescription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Prescriptions by Patient ID
const getPrescriptionsByPatient = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ patient: req.params.patientId })
      .populate('doctor', 'name email')
      .populate('appointment')
      .sort({ createdAt: -1 });

    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createPrescription,
  getAllPrescriptions,
  getPrescriptionById,
  getPrescriptionsByPatient
};
