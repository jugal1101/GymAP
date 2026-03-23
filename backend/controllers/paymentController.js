const Payment = require("../models/Payment");
const Member = require("../models/Member");
const Plan = require("../models/Plan");

// ➕ Add Payment
exports.addPayment = async (req, res) => {
  try {
    const { member, plan, amount } = req.body;

    const payment = await Payment.create(req.body);

    // 🔥 Update member expiry based on plan
    if (plan) {
      const selectedPlan = await Plan.findById(plan);

      const expiry = new Date();
      expiry.setDate(expiry.getDate() + selectedPlan.duration);

      await Member.findByIdAndUpdate(member, {
        plan: selectedPlan.name,
        expiryDate: expiry,
        status: "active",
      });
    }

    res.status(201).json(payment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📄 Get Payments
exports.getPayments = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate("member")
      .populate("plan")
      .sort({ createdAt: -1 });

    res.json(payments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ❌ Delete Payment (Admin only)
exports.deletePayment = async (req, res) => {
  try {
    await Payment.findByIdAndDelete(req.params.id);
    res.json({ message: "Payment deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};