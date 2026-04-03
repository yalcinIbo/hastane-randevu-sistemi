const Appointment = require("../models/Appointment");
const User = require("../models/User");

// 1. Randevu Oluştur (7 Gün Engelli)
exports.createAppointment = async (req, res) => {
  try {
    const { doctorId, date, time, city, hospital } = req.body;
    const patientId = req.user.id;

    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const blocked = await Appointment.findOne({
      patientId,
      status: "cancelled",
      cancelledAt: { $gte: oneWeekAgo },
    });

    if (blocked)
      return res
        .status(403)
        .json({ msg: "İptal nedeniyle 7 gün engeliniz var." });

    const newAppointment = new Appointment({
      patientId,
      doctorId,
      date,
      time,
      city,
      hospital,
      updatedCount: 0, // KRİTİK: Başlangıçta 0 olarak set ediyoruz
    });
    await newAppointment.save();
    res.status(201).json({ msg: "Randevu alındı." });
  } catch (err) {
    if (err.code === 11000)
      return res.status(409).json({ msg: "Bu saat doldu." });
    res.status(500).json({ msg: "Hata oluştu." });
  }
};

// 2. İptal Et
exports.cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment)
      return res.status(404).json({ msg: "Randevu bulunamadı." });

    appointment.status = "cancelled";
    appointment.cancelledAt = new Date();
    await appointment.save();
    res.json({ msg: "İptal edildi, 7 gün engel başladı." });
  } catch (err) {
    res.status(500).json({ msg: "İptal işlemi başarısız." });
  }
};

// 3. Listele
exports.getMyAppointments = async (req, res) => {
  try {
    const filter =
      req.user.role === "doctor"
        ? { doctorId: req.user.id }
        : { patientId: req.user.id };

    const data = await Appointment.find(filter)
      .populate("patientId doctorId", "fullName tcNo branch hospital")
      .sort({ createdAt: -1 }); // En yeni randevular üstte görünsün

    res.json(data);
  } catch (err) {
    res.status(500).json({ msg: "Liste çekilemedi." });
  }
};

// 4. Doktor Arama
exports.searchDoctors = async (req, res) => {
  try {
    const { city, hospital, branch } = req.query;
    const doctors = await User.find({
      role: "doctor",
      city,
      hospital,
      branch,
    }).select("fullName _id branch hospital");
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ msg: "Arama başarısız." });
  }
};
