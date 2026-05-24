const Subscription = require('../models/Subscription');
const Clinic = require('../models/Clinic');

// Create Subscription (Super Admin only)
const createSubscription = async (req, res) => {
  try {
    const { clinic, plan, startDate, endDate, amount } = req.body;

    // Verify clinic exists
    const clinicExists = await Clinic.findById(clinic);
    if (!clinicExists) {
      return res.status(404).json({ message: 'Clinic not found' });
    }

    const subscription = await Subscription.create({
      clinic,
      plan,
      startDate,
      endDate,
      amount,
      isActive: true
    });

    // Update clinic with subscription reference
    clinicExists.subscription = subscription._id;
    await clinicExists.save();

    res.status(201).json(subscription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Subscriptions
const getAllSubscriptions = async (req, res) => {
  try {
    let subscriptions;

    if (req.user.role === 'superadmin') {
      subscriptions = await Subscription.find()
        .populate('clinic')
        .sort({ createdAt: -1 });
    } else {
      subscriptions = await Subscription.find({ clinic: req.user.clinic })
        .sort({ createdAt: -1 });
    }

    res.json(subscriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Subscription by ID
const getSubscriptionById = async (req, res) => {
  try {
    const subscription = await Subscription.findById(req.params.id).populate('clinic');

    if (!subscription) {
      return res.status(404).json({ message: 'Subscription not found' });
    }

    // Check authorization
    if (req.user.role !== 'superadmin' && subscription.clinic?.toString() !== req.user.clinic?.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(subscription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Subscription
const updateSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findById(req.params.id);

    if (!subscription) {
      return res.status(404).json({ message: 'Subscription not found' });
    }

    // Check authorization
    if (req.user.role !== 'superadmin' && subscription.clinic?.toString() !== req.user.clinic?.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { plan, startDate, endDate, amount, isActive } = req.body;

    if (plan) subscription.plan = plan;
    if (startDate) subscription.startDate = startDate;
    if (endDate) subscription.endDate = endDate;
    if (amount) subscription.amount = amount;
    if (isActive !== undefined) subscription.isActive = isActive;

    await subscription.save();
    res.json(subscription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Check Subscription Status
const checkSubscriptionStatus = async (req, res) => {
  try {
    const clinic = await Clinic.findById(req.user.clinic).populate('subscription');

    if (!clinic || !clinic.subscription) {
      return res.json({ active: false, message: 'No subscription found' });
    }

    const subscription = clinic.subscription;
    const now = new Date();
    const isActive = subscription.isActive && now >= new Date(subscription.startDate) && now <= new Date(subscription.endDate);

    res.json({
      active: isActive,
      subscription: {
        plan: subscription.plan,
        startDate: subscription.startDate,
        endDate: subscription.endDate,
        amount: subscription.amount
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createSubscription,
  getAllSubscriptions,
  getSubscriptionById,
  updateSubscription,
  checkSubscriptionStatus
};
