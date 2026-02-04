const mongoose = require("mongoose");

const checkSchema = new mongoose.Schema({
  imei: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Check", checkSchema);
