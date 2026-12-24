import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

export const sendInquiryNotification = async (inquiryData) => {
  const mailOptions = {
    from: `"Manoj Visuals Website" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_USER, // Sends to yourself
    subject: `🔔 New Inquiry: ${inquiryData.name} - ${inquiryData.serviceRequired || 'General'}`,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #080A12; color: #ffffff;">
        <h2 style="color: #FF7518;">New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${inquiryData.name}</p>
        <p><strong>Email:</strong> ${inquiryData.email}</p>
        <p><strong>Phone:</strong> ${inquiryData.phone || 'N/A'}</p>
        <p><strong>Service:</strong> ${inquiryData.serviceRequired || 'Not specified'}</p>
        <hr style="border-color: #333;">
        <h3>Message:</h3>
        <p style="background: #111522; padding: 15px; border-radius: 8px;">${inquiryData.message}</p>
        <p style="color: #888; font-size: 12px;">Sent from Manoj Visuals Website</p>
      </div>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('✅ Email notification sent to admin');
  } catch (error) {
    console.error('❌ Failed to send email notification:', error.message);
  }
};