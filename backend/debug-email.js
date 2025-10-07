// Create this file as debug-email.js in your backend root folder
require('dotenv').config();
const nodemailer = require('nodemailer');

const testDirectEmail = async () => {
  console.log('=== DIRECT EMAIL TEST ===');
  
  try {
    // Create transporter directly
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    console.log('Testing with:');
    console.log('From:', process.env.EMAIL_USER);
    console.log('To: aditirjahagirdar@gmail.com');
    
    // Verify connection
    await transporter.verify();
    console.log('✅ SMTP connection verified');

    // Send simple test email
    const result = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: 'aditirjahagirdar@gmail.com',
      subject: 'DIRECT TEST - Vyshnavi Registration System',
      html: `
        <h2>Direct Email Test</h2>
        <p>Dear Student,</p>
        <p>This is a direct test email from Vyshnavi registration system.</p>
        <p><strong>If you receive this email, the system CAN send emails to students!</strong></p>
        <p>Time sent: ${new Date().toLocaleString()}</p>
        <hr>
        <p>Vyshnavi Computer Education Solutions</p>
      `
    });

    console.log('✅ EMAIL SENT SUCCESSFULLY!');
    console.log('Message ID:', result.messageId);
    console.log('Accepted:', result.accepted);
    console.log('Rejected:', result.rejected);
    
    if (result.rejected && result.rejected.length > 0) {
      console.log('⚠️  Some emails were rejected:', result.rejected);
    }

  } catch (error) {
    console.error('❌ DIRECT EMAIL TEST FAILED:');
    console.error('Error:', error.message);
    console.error('Code:', error.code);
    
    if (error.code === 'EAUTH') {
      console.error('🔐 AUTHENTICATION FAILED - Check your EMAIL_PASS (App Password)');
    }
    if (error.code === 'ENOTFOUND') {
      console.error('🌐 NETWORK ERROR - Check your internet connection');
    }
  }
};

// Also test environment variables
console.log('=== ENVIRONMENT CHECK ===');
console.log('EMAIL_HOST:', process.env.EMAIL_HOST);
console.log('EMAIL_PORT:', process.env.EMAIL_PORT);
console.log('EMAIL_USER:', process.env.EMAIL_USER);
console.log('EMAIL_PASS:', process.env.EMAIL_PASS ? '***Set***' : 'NOT SET');
console.log('EMAIL_FROM:', process.env.EMAIL_FROM);

testDirectEmail();