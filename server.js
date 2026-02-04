require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const rateLimit = require("express-rate-limit");
mongoose.connect(process.env.MONGO_URI)

const reportRoute = require("./routes/report");
const checkRoute = require("./routes/check");
const deleteRoute = require("./routes/delete");

const app = express();
const PORT = process.env.PORT || 3000;



app.use(cors());
app.use(express.json());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests, try again later."
});

app.use(limiter);

// MongoDB connection (ENV)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log("❌ MongoDB error:", err));

app.get("/", (req, res) => {
  res.send("Backend running");
});

app.use("/report", reportRoute);
app.use("/check", checkRoute);
app.use("/delete", deleteRoute);

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
