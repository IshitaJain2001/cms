const Appointment = require('../models/Appointment');
const Patient = require('../models/Patient');
const User = require('../models/User');

// Book Appointment
const bookAppointment = async (req, res) => {
  try {
    const { patient, doctor, date, slot } = req.body;

    // Verify patient exists
    const patientExists = await Patient.findById(patient);
    if (!patientExists) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    // Verify doctor exists
    const doctorExists = await User.findById(doctor);
    if (!doctorExists || doctorExists.role !== 'doctor') {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    // Check if slot is already booked
    const existingAppointment = await Appointment.findOne({
      doctor,
      date: new Date(date),
      slot,
      status: 'booked'
    });

    if (existingAppointment) {
      return res.status(400).json({ message: 'Slot already booked' });
    }

    const appointment = await Appointment.create({
      patient,
      doctor,
      clinic: req.user.clinic,
      date: new Date(date),
      slot,
      status: 'booked'
    });

    res.status(201).json(await appointment.populate(['patient', 'doctor']));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Appointments
const getAllAppointments = async (req, res) => {
  try {
    let appointments;

    if (req.user.role === 'superadmin') {
      appointments = await Appointment.find()
        .populate('patient')
        .populate('doctor', 'name email')
        .populate('clinic')
        .sort({ date: -1 });
    } else if (req.user.role === 'doctor') {
      appointments = await Appointment.find({ doctor: req.user._id })
        .populate('patient')
        .populate('doctor', 'name email')
        .sort({ date: -1 });
    } else {
      appointments = await Appointment.find({ clinic: req.user.clinic })
        .populate('patient')
        .populate('doctor', 'name email')
        .sort({ date: -1 });
    }

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Appointment by ID
const getAppointmentById = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate('patient')
      .populate('doctor', 'name email')
      .populate('clinic');

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Check authorization
    if (req.user.role !== 'superadmin' && appointment.clinic?.toString() !== req.user.clinic?.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Appointment
const updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Check authorization
    if (req.user.role !== 'superadmin' && appointment.clinic?.toString() !== req.user.clinic?.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { date, slot, status } = req.body;

    if (date) appointment.date = new Date(date);
    if (slot) appointment.slot = slot;
    if (status) appointment.status = status;

    await appointment.save();
    res.json(await appointment.populate(['patient', 'doctor']));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cancel Appointment
const cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Check authorization
    if (req.user.role !== 'superadmin' && appointment.clinic?.toString() !== req.user.clinic?.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    appointment.status = 'cancelled';
    await appointment.save();

    res.json({ message: 'Appointment cancelled successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Doctor's Available Slots
const getDoctorSlots = async (req, res) => {
  try {
    const { doctorId, date } = req.query;

    if (!doctorId || !date) {
      return res.status(400).json({ message: 'Doctor ID and date are required' });
    }

    // Define available time slots
    const allSlots = [
      '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
      '12:00', '12:30', '14:00', '14:30', '15:00', '15:30',
      '16:00', '16:30', '17:00', '17:30'
    ];

    // Get booked slots
    const bookedAppointments = await Appointment.find({
      doctor: doctorId,
      date: new Date(date),
      status: 'booked'
    });

    const bookedSlots = bookedAppointments.map(apt => apt.slot);
    const availableSlots = allSlots.filter(slot => !bookedSlots.includes(slot));

    res.json({ availableSlots, bookedSlots });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  bookAppointment,
  getAllAppointments,
  getAppointmentById,
  updateAppointment,
  cancelAppointment,
  getDoctorSlots
};
