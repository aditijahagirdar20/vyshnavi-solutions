const nodemailer = require('nodemailer');

const createTransporter = () => {
  console.log('Creating email transporter with config:', {
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: process.env.EMAIL_SECURE === 'true',
    user: process.env.EMAIL_USER ? process.env.EMAIL_USER.substring(0, 5) + '***' : 'not set'
  });

  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.EMAIL_PORT) || 587,
    secure: process.env.EMAIL_SECURE === 'true', // false for 587, true for 465
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    },
    // Remove TLS config that might cause issues
    // The debug file doesn't use this and works fine
  });
};

const sendEmail = async (options) => {
  try {
    console.log('Attempting to send email to:', options.to);
    
    const transporter = createTransporter();
    
    // Verify transporter connection (same as debug file)
    try {
      await transporter.verify();
      console.log('SMTP connection verified successfully');
    } catch (verifyError) {
      console.error('SMTP verification failed:', verifyError);
      throw new Error('Email server connection failed: ' + verifyError.message);
    }
    
    const mailOptions = {
      from: process.env.EMAIL_USER, // Use EMAIL_USER directly like debug file
      to: options.to,
      subject: options.subject,
      html: options.html
    };

    console.log('Sending email with options:', {
      from: mailOptions.from,
      to: mailOptions.to,
      subject: mailOptions.subject
    });

    const result = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', {
      messageId: result.messageId,
      accepted: result.accepted,
      rejected: result.rejected,
      response: result.response
    });

    // Check if email was rejected
    if (result.rejected && result.rejected.length > 0) {
      console.error('Some emails were rejected:', result.rejected);
      throw new Error(`Email rejected by server: ${result.rejected.join(', ')}`);
    }

    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error('Detailed email error:', {
      message: error.message,
      code: error.code,
      command: error.command,
      response: error.response,
      responseCode: error.responseCode
    });
    
    // Add specific error handling like debug file
    if (error.code === 'EAUTH') {
      console.error('🔐 AUTHENTICATION FAILED - Check your EMAIL_PASS (App Password)');
    }
    if (error.code === 'ENOTFOUND') {
      console.error('🌐 NETWORK ERROR - Check your internet connection');
    }
    
    throw error;
  }
};

module.exports = { sendEmail };