const mongoose = require("mongoose");

const dentistSchema = new mongoose.Schema({
  name: { type: String, required: true },
  qualification: String,
  experience: Number,
  clinicName: String,
  address: String,
  location: String,
  photo: String,

  // ⭐ NEW
  rating: {
    type: Number,
    default: 4.5
  },

  // 🟢 Availability
  available: {
    type: Boolean,
    default: true
  }
});

module.exports = mongoose.model("Dentist", dentistSchema);