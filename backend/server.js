require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const nodemailer = require("nodemailer");
const { createClient } = require("@supabase/supabase-js");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Supabase Admin Client (uses SECRET key — backend only!)
const supabaseAdmin = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SECRET_KEY
);

// Gmail SMTP Transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

// In-memory OTP store: { "email": { otp: "123456", expiresAt: timestamp } }
// Note: For maximum reliability on Vercel serverless functions, consider storing OTPs in a Supabase table instead of memory.
const otpStore = new Map();

// 1. Send 6-digit OTP from your Gmail ID
app.post("/api/send-reset-otp", async (req, res) => {
  try {
    const email = (req.body.email || "").trim().toLowerCase();
    if (!email) {
      return res.status(400).json({ error: "Email is required." });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes
    otpStore.set(email, { otp, expiresAt });

    await transporter.sendMail({
      from: `"FinControlPro" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: "FinControlPro — Password Reset OTP",
      html: `
        <div style="font-family:Arial,sans-serif; max-width:460px; margin:auto; padding:24px; border:1px solid #e2e8f0; border-radius:12px;">
          <h2 style="color:#4f46e5; margin-top:0;">FinControlPro</h2>
          <p>Use the 6-digit OTP below to reset your password:</p>
          <div style="font-size:30px; font-weight:bold; letter-spacing:8px; background:#eef2ff; color:#312e81; padding:12px 20px; border-radius:8px; display:inline-block; margin:12px 0;">
            ${otp}
          </div>
          <p style="font-size:12px; color:#64748b;">This OTP expires in 10 minutes. If you did not request this, ignore this email.</p>
        </div>
      `,
    });

    res.json({ success: true, message: "OTP sent to your email." });
  } catch (err) {
    console.error("Send OTP error:", err);
    res.status(500).json({ error: "Failed to send OTP email." });
  }
});

// 2. Verify OTP and update password in Supabase
app.post("/api/reset-password", async (req, res) => {
  try {
    const email = (req.body.email || "").trim().toLowerCase();
    const otp = (req.body.otp || "").trim();
    const newPassword = req.body.newPassword || "";

    if (!email || !otp || newPassword.length < 6) {
      return res.status(400).json({ error: "Email, OTP, and password (min 6 chars) are required." });
    }

    const record = otpStore.get(email);
    if (!record || record.otp !== otp) {
      return res.status(400).json({ error: "Invalid OTP." });
    }
    if (Date.now() > record.expiresAt) {
      otpStore.delete(email);
      return res.status(400).json({ error: "OTP expired. Please request a new one." });
    }

    const { data: listData, error: listError } = await supabaseAdmin.auth.admin.listUsers();
    if (listError) {
      return res.status(500).json({ error: listError.message });
    }

    const user = listData.users.find(u => u.email?.toLowerCase() === email);
    if (!user) {
      return res.status(404).json({ error: "No account found with this email." });
    }

    const { error: updateError } = await supabaseAdmin.auth.admin.updateUserById(user.id, {
      password: newPassword,
    });
    if (updateError) {
      return res.status(500).json({ error: updateError.message });
    }

    otpStore.delete(email);
    res.json({ success: true, message: "Password updated successfully!" });
  } catch (err) {
    console.error("Reset password error:", err);
    res.status(500).json({ error: "Failed to reset password." });
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "FinControlPro Server" });
});

// Serve frontend folder (used when running locally)
const frontendPath = path.join(__dirname, "../frontend");
app.use(express.static(frontendPath));

app.get("*", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

// Export for Vercel Serverless Functions
module.exports = app;

// Only listen on a port when run directly on localhost / Render / Railway
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`FinControlPro running at http://localhost:${PORT}`);
  });
}
```[cite: 6]
