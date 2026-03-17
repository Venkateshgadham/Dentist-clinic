require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const dentistRoutes = require("./routes/dentistRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/dentists", dentistRoutes);
app.use("/api/appointments", appointmentRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});