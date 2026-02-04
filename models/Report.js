const mongoose = require("mongoose");

const ReportSchema = new mongoose.Schema({
  imei: { type: String, required: true, unique: true },
  ownerContact: { type: String, required: true },
  token: { type: String, required: true }, // code secret
  status: { type: String, default: "stolen" },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Report", ReportSchema);
