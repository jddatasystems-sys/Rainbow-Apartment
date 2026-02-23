import { transporter } from "../utils/mailer.js";

export const sendContactMail = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    // ✅ Validation for your frontend GUI
    if (!name || !email || !phone || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required: name, email, phone, message",
      });
    }

    // ✅ Simple email template (matches your form fields)
    const html = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <h2 style="margin:0 0 12px; color:#0b1b3a;">New Inquiry Received</h2>

        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone}</p>

        <p><b>Message:</b></p>
        <div style="padding:12px;border:1px solid #ddd;border-radius:10px;background:#fafafa;">
          ${String(message).replace(/\n/g, "<br/>")}
        </div>

        <p style="margin-top:14px;color:#777;">Sent from your website form.</p>
      </div>
    `;

    // ✅ Send to YOUR company email (EMAIL_USER)
    const info = await transporter.sendMail({
      from: `"Website Form" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER, // ✅ YOU will receive
      replyTo: email, // ✅ when you reply, it goes to customer email
      subject: `📩 New Message from ${name}`,
      html,
    });

    return res.status(200).json({
      success: true,
      message: "Email sent successfully",
      messageId: info.messageId,
    });
  } catch (error) {
    console.error("sendContactMail error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to send email",
      error: error?.message,
    });
  }
};