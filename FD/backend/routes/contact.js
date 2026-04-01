const express = require("express");
const router = express.Router();
const nodemailer = require("nodemailer");
const Message = require("../models/Message");

// Input validation helper
function validateContact({ name, email, message }) {
  const errors = [];
  if (!name || name.trim().length === 0) errors.push("Name is required");
  if (!email || !/^[^@]+@[^@]+\.[^@]+$/.test(email)) errors.push("Valid email is required");
  if (!message || message.trim().length === 0) errors.push("Message is required");
  if (message && message.length > 2000) errors.push("Message too long (max 2000 chars)");
  return errors;
}

router.post("/", async (req, res) => {
  const { name, email, message } = req.body;

  // Validate
  const errors = validateContact({ name, email, message });
  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  try {
    // Save to MongoDB
    await Message.create({ name: name.trim(), email: email.trim(), message: message.trim() });

    // Send email (only if env vars are set)
    if (process.env.EMAIL && process.env.EMAIL_PASS) {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.EMAIL,
          pass: process.env.EMAIL_PASS,
        },
      });

      await transporter.sendMail({
        from: `"Portfolio Contact" <${process.env.EMAIL}>`,
        to: process.env.RECIPIENT_EMAIL || process.env.EMAIL,
        replyTo: email,
        subject: `New Portfolio Message from ${name}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; background: #0D0D0D; color: #F5F0E8; padding: 32px; border-radius: 12px;">
            <h2 style="color: #FF4D00; margin-bottom: 8px;">New Contact Message</h2>
            <p style="color: #8A8A8A; margin-bottom: 24px; font-size: 14px;">From your portfolio website</p>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #222; color: #8A8A8A; font-size: 13px; width: 100px;">Name</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #222; color: #F5F0E8; font-size: 14px;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #222; color: #8A8A8A; font-size: 13px;">Email</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #222; color: #F5F0E8; font-size: 14px;"><a href="mailto:${email}" style="color: #FF4D00;">${email}</a></td>
              </tr>
              <tr>
                <td style="padding: 12px 0; color: #8A8A8A; font-size: 13px; vertical-align: top;">Message</td>
                <td style="padding: 12px 0; color: #F5F0E8; font-size: 14px; line-height: 1.6;">${message.replace(/\n/g, "<br>")}</td>
              </tr>
            </table>
          </div>
        `,
      });
    } else {
      console.log("⚠️  Email not configured — skipping email send. Message saved to DB.");
    }

    return res.status(200).json({ success: true, message: "Message received!" });
  } catch (err) {
    console.error("Contact route error:", err);
    return res.status(500).json({ success: false, error: "Server error. Please try again." });
  }
});

// Get all messages (protected — add auth middleware in production)
router.get("/", async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 }).limit(50);
    res.json({ success: true, messages });
  } catch (err) {
    res.status(500).json({ success: false, error: "Server error" });
  }
});

module.exports = router;
