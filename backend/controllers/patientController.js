const Patient = require('../models/Patient');

// Register Patient
const registerPatient = async (req, res) => {
  try {
    const { name, email, phone, dob, gender, address } = req.body;

    const patient = await Patient.create({
      name,
      email,
      phone,
      dob,
      gender,
      address,
      clinic: req.user.clinic,
      registeredBy: req.user._id
    });

    res.status(201).json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Patients
const getAllPatients = async (req, res) => {
  try {
    let patients;

    if (req.user.role === 'superadmin') {
      patients = await Patient.find().populate('clinic').populate('registeredBy', 'name email').sort({ createdAt: -1 });
    } else {
      patients = await Patient.find({ clinic: req.user.clinic })
        .populate('registeredBy', 'name email')
        .sort({ createdAt: -1 });
    }

    res.json(patients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Patient by ID
const getPatientById = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id)
      .populate('clinic')
      .populate('registeredBy', 'name email');

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    // Check authorization
    if (req.user.role !== 'superadmin' && patient.clinic?.toString() !== req.user.clinic?.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Patient
const updatePatient = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    // Check authorization
    if (req.user.role !== 'superadmin' && patient.clinic?.toString() !== req.user.clinic?.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { name, email, phone, dob, gender, address } = req.body;

    if (name) patient.name = name;
    if (email) patient.email = email;
    if (phone) patient.phone = phone;
    if (dob) patient.dob = dob;
    if (gender) patient.gender = gender;
    if (address) patient.address = address;

    await patient.save();
    res.json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Patient
const deletePatient = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    // Check authorization
    if (req.user.role !== 'superadmin' && patient.clinic?.toString() !== req.user.clinic?.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Patient.findByIdAndDelete(req.params.id);
    res.json({ message: 'Patient deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  registerPatient,
  getAllPatients,
  getPatientById,
  updatePatient,
  deletePatient
};
