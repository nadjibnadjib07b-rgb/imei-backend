const express = require("express");
const router = express.Router();
const Report = require("../models/Report");

router.post("/", async (req, res) => {
  try {
    const { imei, token } = req.body;

    if (!imei || !token) {
      return res.json({ success: false, message: "Missing data" });
    }

    const report = await Report.findOne({ imei, token });

    if (!report) {
      return res.json({ success: false, message: "Invalid IMEI or token" });
    }

    await Report.deleteOne({ imei, token });

    res.json({ success: true });

  } catch (err) {
    console.error("❌ Delete error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;
