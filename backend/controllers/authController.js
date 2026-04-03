const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const {
      tcNo,
      fullName,
      password,
      role,
      city,
      hospital,
      branch,
      phoneNumber,
    } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      tcNo,
      fullName,
      password: hashedPassword,
      role,
      city,
      hospital,
      branch,
      phoneNumber,
    });

    await newUser.save();
    res.status(201).json({ msg: "Kayıt başarıyla oluşturuldu." });
  } catch (err) {
    res
      .status(400)
      .json({
        msg: "Hata: Bilgileri kontrol edin veya T.C. No zaten kayıtlı.",
      });
  }
};

exports.login = async (req, res) => {
  try {
    const { tcNo, password } = req.body;
    const user = await User.findOne({ tcNo });
    if (!user) return res.status(404).json({ msg: "Kullanıcı bulunamadı." });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Şifre hatalı!" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );
    res.json({
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        role: user.role,
        city: user.city,
        hospital: user.hospital,
        branch: user.branch,
      },
    });
  } catch (err) {
    res.status(500).json({ msg: "Sunucu hatası." });
  }
};

// Profil Güncelleme
exports.updateProfile = async (req, res) => {
  try {
    const { fullName, city, hospital, branch, phoneNumber, password } =
      req.body;
    const userId = req.user.id;

    let updateData = { fullName, city, hospital, branch, phoneNumber };

    if (password) {
      updateData.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = await User.findByIdAndUpdate(userId, updateData, {
      new: true,
    }).select("-password");
    res.json({ msg: "Profiliniz güncellendi.", user: updatedUser });
  } catch (err) {
    res.status(500).json({ msg: "Güncelleme başarısız." });
  }
};
