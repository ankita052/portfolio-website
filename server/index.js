const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();
app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "ankitash68@gmail.com",
    pass: "drlqjvpcezndbson"
  }
});

app.post("/contact", async (req, res) => {
  const { name, email, message } = req.body;

  try {
   await transporter.sendMail({
  from: "YOUR_GMAIL@gmail.com",   // ✅ Always your Gmail
  to: "YOUR_GMAIL@gmail.com",
  subject: `Portfolio Message from ${name}`,
  text: `From: ${email}\n\n${message}`
});

    res.send("Success");
  } catch (err) {
    res.status(500).send("Error");
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});