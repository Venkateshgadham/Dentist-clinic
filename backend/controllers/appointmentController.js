const Appointment = require("../models/Appointment");

exports.createAppointment = async (req, res) => {
  const data = new Appointment(req.body);
  await data.save();
  res.json({ message: "Appointment booked" });
};

exports.getAppointments = async (req, res) => {
  const data = await Appointment.find();
  res.json(data);
};

exports.updateStatus = async (req, res) => {
  await Appointment.findByIdAndUpdate(req.params.id, {
    status: "Completed"
  });
  res.json({ message: "Updated" });
};