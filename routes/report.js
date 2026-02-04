const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator");
const Report = require("../models/Report");
const Check = require("../models/Check");

router.post(
  "/",
  body("imei").isLength({ min: 15, max: 15 }).isNumeric(),
  body("contact").notEmpty(),

  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.json({ success: false, message: "Invalid input data" });
    }

    const { imei, contact } = req.body;

    try {
      const existing = await Report.findOne({ imei });
      if (existing) {
        return res.json({ success: false, message: "Already reported" });
      }

      const oldChecks = await Check.find({ imei });

      const token = Math.random().toString(36).substring(2, 10);

      const report = new Report({
        imei,
        ownerContact: contact,
        token
      });

      await report.save();

      return res.json({
        success: true,
        token,
        message: oldChecks.length > 0
          ? "⚠️ Someone has already searched for your phone before."
          : "Report saved successfully"
      });

    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: "Server error" });
    }
  }
);

module.exports = router;
