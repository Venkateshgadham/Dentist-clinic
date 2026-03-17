const express = require("express");
const router = express.Router();

const {
  createAppointment,
  getAppointments,
  updateStatus
} = require("../controllers/appointmentController");

router.post("/", createAppointment);
router.get("/", getAppointments);
router.put("/:id", updateStatus);

module.exports = router;