const mongoose = require("mongoose");

const trainerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    specialization: {
      type: String,
    },
    phone: {
      type: String,
    },
    experience: {
      type: Number, // in years
    },
    salary: {
      type: Number,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Trainer", trainerSchema);