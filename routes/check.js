const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator");
const Report = require("../models/Report");
const Check = require("../models/Check");

router.post(
  "/",
  body("imei").isLength({ min: 15, max: 15 }).isNumeric(),

  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.json({ status: "error", message: "Invalid IMEI" });
    }

    const { imei } = req.body;

    try {
      // ✅ نسجل كل check
      await Check.create({ imei });

      const found = await Report.findOne({ imei });

      if (found) {
        console.log("🔔 Someone searched for your phone:", found.ownerContact);

        return res.json({
          status: "stolen",
          ownerContact: found.ownerContact
        });
      }

      return res.json({ status: "clean" });

    } catch (err) {
      console.error(err);
      res.status(500).json({ status: "error", message: "Server error" });
    }
  }
);

module.exports = router;
