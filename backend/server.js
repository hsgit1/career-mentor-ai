const express = require("express");
const cors = require("cors");
require("dotenv").config();
const healthRoutes = require("./routes/healthRoutes");
const dbRoutes = require("./routes/dbRoutes");
const authRoutes = require("./routes/authRoutes");
const profileRoutes = require("./routes/profileRoutes");
const aiRoutes = require("./routes/aiRoutes");
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/profile", profileRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api", healthRoutes);
app.use("/api", dbRoutes);

app.get("/", (req, res) => {
  res.send("Career Mentor AI Backend is running");
});

/*app.get("/api/health", (req, res) => {
  res.json({
    status: "success",
    message: "Backend server is healthy",
  });
});*/
app.use("/api", healthRoutes);
app.use("/api", dbRoutes);
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});