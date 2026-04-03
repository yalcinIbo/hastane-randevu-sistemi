const express = require("express");
const router = express.Router();
const appointmentController = require("../controllers/appointmentController");
const auth = require("../middleware/auth");

router.post("/", auth, appointmentController.createAppointment);
router.get("/me", auth, appointmentController.getMyAppointments);
router.get("/search", auth, appointmentController.searchDoctors); // Doktor arama yolu
router.patch("/:id/cancel", auth, appointmentController.cancelAppointment);

module.exports = router;
