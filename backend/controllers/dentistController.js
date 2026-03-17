const Dentist = require("../models/Dentist");

exports.getDentists = async (req, res) => {
  const data = await Dentist.find();
  res.json(data);
};

exports.addDentist = async (req, res) => {
  const dentist = new Dentist(req.body);
  await dentist.save();
  res.json(dentist);
};