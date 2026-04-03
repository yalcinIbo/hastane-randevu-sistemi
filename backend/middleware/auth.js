const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const token = req.header("Authorization");
  if (!token)
    return res.status(401).json({ msg: "Yetkisiz erişim, giriş yapınız." });

  try {
    const decoded = jwt.verify(token.split(" ")[1], process.env.JWT_SECRET);
    req.user = decoded; // req.user.id ve req.user.role artık tüm fonksiyonlarda kullanılabilir
    next();
  } catch (err) {
    res.status(401).json({ msg: "Oturum süresi dolmuş veya geçersiz token." });
  }
};
