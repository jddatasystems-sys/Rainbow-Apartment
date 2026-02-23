import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  host: "mail.nnpsl.com",   // ✅ company SMTP host
  port: 465,                // ✅ SSL port
  secure: true,             // ✅ true for 465 (SSL)
  auth: {
    user: process.env.EMAIL_USER, // full email address
    pass: process.env.EMAIL_PASS, // email account password
  },
});

// optional verify
export async function verifyMailer() {
  try {
    await transporter.verify();
    console.log("✅ Mail transporter is ready");
  } catch (err) {
    console.error("❌ Mail transporter error:", err.message);
  }
}