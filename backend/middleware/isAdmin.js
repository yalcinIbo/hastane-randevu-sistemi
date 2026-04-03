module.exports = (req, res, next) => {
  // req.user zaten 'auth' middleware'inden geliyor
  if (req.user && req.user.role === "admin") {
    next(); // Admin ise devam et
  } else {
    res
      .status(403)
      .json({ msg: "Erişim engellendi: Bu işlemi sadece admin yapabilir." });
  }
};
