// Vercel serverless — send verification code via Gmail (admin panel credentials)
const nodemailer = require("nodemailer");

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ ok: false, error: "Method not allowed" });

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
    const { email, code, gmail, pass } = body;

    if (!email || !code) {
      return res.status(400).json({ ok: false, error: "Missing email or code" });
    }
    if (!gmail || !pass) {
      return res.status(400).json({ ok: false, error: "Admin has not configured Gmail + App Password" });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: String(gmail).trim(),
        pass: String(pass).replace(/\s/g, "") // app passwords may be pasted with spaces
      }
    });

    await transporter.sendMail({
      from: `"Satron Lite" <${String(gmail).trim()}>`,
      to: String(email).trim(),
      subject: "Your Satron Lite verification code",
      text: `Your Satron Lite verification code is: ${code}\n\nThis code expires in 10 minutes.\nIf you did not request this, ignore this email.`,
      html: `
        <div style="font-family:Arial,sans-serif;background:#0a0a0a;color:#fff;padding:24px;border-radius:12px">
          <h2 style="color:#FE2C55;margin:0 0 12px">Satron Lite</h2>
          <p style="color:#ccc">Your verification code:</p>
          <p style="font-size:32px;font-weight:bold;letter-spacing:8px;color:#fff;margin:16px 0">${code}</p>
          <p style="color:#888;font-size:12px">Expires in 10 minutes. If you did not request this, ignore this email.</p>
        </div>
      `
    });

    return res.status(200).json({ ok: true, message: "Email sent" });
  } catch (e) {
    console.error(e);
    return res.status(500).json({
      ok: false,
      error: e.message || "Failed to send email. Check Gmail + App Password."
    });
  }
};
