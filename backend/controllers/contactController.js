const { createTransporter } = require('../config/email');

/**
 * Controller: sendContactEmail
 * Receives validated & sanitized contact form data,
 * sends an email to the portfolio owner via Nodemailer,
 * and returns a JSON response.
 */
const sendContactEmail = async (req, res) => {
  const { name, email, subject, message } = req.body;

  try {
    const transporter = createTransporter();

    // Email sent to portfolio owner
    const ownerMailOptions = {
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #E2E8F0; border-radius: 8px;">
          <h2 style="color: #1A202C; border-bottom: 2px solid #2563EB; padding-bottom: 10px;">New Portfolio Message</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; color: #4A5568; font-weight: bold; width: 100px;">Name:</td>
              <td style="padding: 8px 0; color: #1A202C;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #4A5568; font-weight: bold;">Email:</td>
              <td style="padding: 8px 0; color: #1A202C;"><a href="mailto:${email}" style="color: #2563EB;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #4A5568; font-weight: bold;">Subject:</td>
              <td style="padding: 8px 0; color: #1A202C;">${subject}</td>
            </tr>
          </table>
          <div style="margin-top: 20px;">
            <p style="color: #4A5568; font-weight: bold; margin-bottom: 8px;">Message:</p>
            <div style="background: #F8F9FA; padding: 16px; border-radius: 6px; color: #1A202C; line-height: 1.6;">${message.replace(/\n/g, '<br>')}</div>
          </div>
          <p style="margin-top: 20px; color: #718096; font-size: 12px;">This message was sent via your portfolio contact form.</p>
        </div>
      `,
    };

    // Auto-reply to the sender
    const autoReplyOptions = {
      from: `"Ganesh S" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `Thanks for reaching out, ${name}!`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #E2E8F0; border-radius: 8px;">
          <h2 style="color: #2563EB;">Thanks for your message!</h2>
          <p style="color: #1A202C; line-height: 1.6;">Hi ${name},</p>
          <p style="color: #1A202C; line-height: 1.6;">
            Thank you for reaching out. I've received your message and will get back to you as soon as possible, typically within 24–48 hours.
          </p>
          <p style="color: #4A5568; line-height: 1.6;"><strong>Your message:</strong><br/>${message.replace(/\n/g, '<br>')}</p>
          <hr style="border: none; border-top: 1px solid #E2E8F0; margin: 20px 0;"/>
          <p style="color: #1A202C;">Best regards,<br/><strong>Ganesh S</strong><br/>Full-Stack Developer</p>
          <p style="color: #718096; font-size: 12px;">
            <a href="https://www.linkedin.com/in/ganesh-s-554392337/" style="color: #2563EB;">LinkedIn</a> |
            <a href="mailto:s.selvaganesh2005@gmail.com" style="color: #2563EB;">Email</a>
          </p>
        </div>
      `,
    };

    // Send both emails concurrently
    await Promise.all([
      transporter.sendMail(ownerMailOptions),
      transporter.sendMail(autoReplyOptions),
    ]);

    return res.status(200).json({
      success: true,
      message: 'Your message has been sent successfully! I will get back to you soon.',
    });
  } catch (error) {
    console.error('Error sending email:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to send your message. Please try again later or contact me directly via email.',
    });
  }
};

module.exports = { sendContactEmail };
