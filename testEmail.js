require("dotenv").config();
const nodemailer = require("nodemailer");

async function test() {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL,
      pass: process.env.EMAIL_PASSWORD
    }
  });

  const info = await transporter.sendMail({
    from: process.env.EMAIL,
    to: process.env.EMAIL,
    subject: "VaultPay Test",
    text: "Email service is working!"
  });

  console.log("Mail sent:", info.messageId);
}

test();