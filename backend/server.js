require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("🚀 MongoDB Bağlantısı Başarılı"))
  .catch((err) => console.error("Bağlantı Hatası:", err));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/appointments", require("./routes/appointmentRoutes"));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`🏥 Hastane API: http://localhost:${PORT}`));
