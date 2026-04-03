const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const auth = require("../middleware/auth"); // JWT Middleware
const isAdmin = require("../middleware/isAdmin");

router.post("/register", authController.register);
router.post("/login", authController.login);
router.put("/profile", auth, authController.updateProfile); // Profil güncelleme yolu

// YENİ: Sadece admin giriş yaptıysa doktor ekleyebilir
router.post("/add-doctor", auth, isAdmin, authController.register);

module.exports = router;
