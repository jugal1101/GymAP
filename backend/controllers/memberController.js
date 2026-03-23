const Member = require("../models/Member");

// ➕ Add Member
exports.addMember = async (req, res) => {
  try {
    const member = await Member.create(req.body);
    res.status(201).json(member);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message }); // 400 makes it clear the client sent bad data
    }
    res.status(500).json({ message: "Server Error" });
  }
};

// 📄 Get All Members
exports.getMembers = async (req, res) => {
  try {
    const members = await Member.find().sort({ createdAt: -1 });
    res.json(members);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 🔍 Get Single Member
exports.getMemberById = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    res.json(member);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 🔄 Update Member
exports.updateMember = async (req, res) => {
  try {
    const member = await Member.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(member);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ❌ Delete Member (Admin only)
exports.deleteMember = async (req, res) => {
  try {
    await Member.findByIdAndDelete(req.params.id);
    res.json({ message: "Member deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
