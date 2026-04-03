const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    city: { type: String, required: true },
    hospital: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    status: {
      type: String,
      enum: ["active", "cancelled", "completed"],
      default: "active",
    },
    updatedCount: { type: Number, default: 0 },
    cancelledAt: { type: Date, default: null },
  },
  { timestamps: true },
); // Ne zaman oluşturulduğunu takip etmek iyidir

// SADECE BU KALSIN: Bir doktorun aynı anca iki randevusu olamaz.
appointmentSchema.index({ doctorId: 1, date: 1, time: 1 }, { unique: true });

module.exports = mongoose.model("Appointment", appointmentSchema);
