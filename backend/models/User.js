const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  tcNo: {
    type: String,
    unique: true,
    required: true,
    minlength: 11,
    maxlength: 11,
  },
  fullName: { type: String, required: true },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ["patient", "doctor", "admin"],
    default: "patient",
  },
  city: { type: String, required: true }, // Kayıt ve Profil için
  hospital: { type: String, required: true }, // Kayıt ve Profil için
  branch: { type: String, default: null }, // Sadece doktorlar için
  phoneNumber: { type: String, required: false, default: "" },
});

module.exports = mongoose.model("User", userSchema);
