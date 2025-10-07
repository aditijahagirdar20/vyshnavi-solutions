const express = require('express');
const Registration = require('../models/Registration');
const { sendEmail } = require('../config/email');
const { generateAdminEmailTemplate, generateStudentEmailTemplate } = require('../utils/emailTemplates');
const { registrationValidation, handleValidationErrors } = require('../middleware/validation');

const router = express.Router();

router.post('/submit', registrationValidation, handleValidationErrors, async (req, res) => {
  try {
    const registration = new Registration(req.body);
    await registration.save();

    console.log('✅ Registration saved successfully');
    console.log('📧 Student email address:', registration.email);
    console.log('🏢 Admin email address: enqvis25@gmail.com');

    // Send admin email first
    let adminEmailSuccess = false;
    try {
      console.log('📤 Sending admin email...');
      const adminResult = await sendEmail({
        to: 'enqvis25@gmail.com',
        subject: `New Course Registration - ${registration.courseName}`,
        html: generateAdminEmailTemplate(registration)
      });
      console.log('✅ Admin email sent successfully:', adminResult.messageId);
      adminEmailSuccess = true;
    } catch (adminEmailError) {
      console.error('❌ Admin email failed:', adminEmailError.message);
    }

    // Send student email with detailed logging
    let studentEmailSuccess = false;
    try {
      console.log('📤 Preparing student email...');
      console.log('👤 Student email recipient:', registration.email);
      console.log('📋 Course name:', registration.courseName);
      console.log('🆔 Registration ID:', registration.registrationId);

      // Validate email format before sending
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(registration.email)) {
        throw new Error(`Invalid email format: ${registration.email}`);
      }

      const studentEmailHTML = generateStudentEmailTemplate(registration);
      console.log('📝 Student email template generated (length):', studentEmailHTML.length);

      console.log('📤 Sending student email now...');
      
      // Add a small delay to avoid rate limiting issues
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const studentResult = await sendEmail({
        to: registration.email,
        subject: `Registration Confirmed - ${registration.courseName} | ${registration.registrationId}`,
        html: studentEmailHTML
      });
      
      console.log('✅ Student email sent successfully!');
      console.log('📨 Student email message ID:', studentResult.messageId);
      studentEmailSuccess = true;
      
    } catch (studentEmailError) {
      console.error('❌ Student email FAILED!');
      console.error('❌ Error message:', studentEmailError.message);
      console.error('❌ Error code:', studentEmailError.code);
      console.error('❌ Full error:', studentEmailError);
      
      // Enhanced error analysis
      if (studentEmailError.message.includes('rejected') || studentEmailError.message.includes('blocked')) {
        console.error('🚫 Email might be blocked by recipient\'s email provider');
        console.error('💡 Suggestion: Ask student to check spam folder or try different email');
      }
      
      if (studentEmailError.message.includes('invalid') || studentEmailError.message.includes('format')) {
        console.error('📧 Email address format might be invalid:', registration.email);
      }

      if (studentEmailError.code === 'EAUTH') {
        console.error('🔐 Authentication failed - check EMAIL_PASS');
      }

      if (studentEmailError.message.includes('timeout')) {
        console.error('⏰ Email timeout - server might be slow');
      }
    }

    // Update email status
    registration.emailSent = studentEmailSuccess;
    await registration.save();

    console.log('📊 Final status:');
    console.log('   Admin email:', adminEmailSuccess ? '✅ Sent' : '❌ Failed');
    console.log('   Student email:', studentEmailSuccess ? '✅ Sent' : '❌ Failed');

    // Return success even if student email fails - registration is still valid
    res.status(201).json({
      success: true,
      message: studentEmailSuccess 
        ? 'Registration submitted successfully! Confirmation email sent.' 
        : 'Registration submitted successfully! You may not receive confirmation email due to technical issues.',
      data: {
        registrationId: registration.registrationId,
        courseName: registration.courseName,
        certification: registration.certification,
        adminEmailSent: adminEmailSuccess,
        studentEmailSent: studentEmailSuccess,
        emailNote: !studentEmailSuccess ? 'Please check your spam folder or contact us if you don\'t receive confirmation email.' : null
      }
    });

  } catch (error) {
    console.error('💥 Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Registration failed. Please try again.'
    });
  }
});

// Enhanced test route with same config as debug file
router.post('/test-student-email', async (req, res) => {
  try {
    const { email, name = 'Test Student' } = req.body;
    
    console.log('🧪 Testing student email to:', email);
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error(`Invalid email format: ${email}`);
    }
    
    const testHTML = `
      <h2>Test Email from Vyshnavi Solutions</h2>
      <p>Dear ${name},</p>
      <p>This is a test email to verify that you can receive emails from our system.</p>
      <p><strong>If you receive this email, the system is working correctly!</strong></p>
      <p>Time sent: ${new Date().toLocaleString()}</p>
      <hr>
      <p>Best regards,<br>Vyshnavi Computer Education Team</p>
    `;
    
    const result = await sendEmail({
      to: email,
      subject: 'Test Email - Vyshnavi Solutions',
      html: testHTML
    });
    
    console.log('✅ Test email sent successfully:', result.messageId);
    
    res.json({
      success: true,
      message: 'Test email sent successfully',
      messageId: result.messageId,
      sentTo: email
    });
    
  } catch (error) {
    console.error('❌ Test email failed:', error);
    res.status(500).json({
      success: false,
      error: error.message,
      details: 'Check server logs for detailed error information'
    });
  }
});

// Add a route to resend student email
router.post('/resend-email/:registrationId', async (req, res) => {
  try {
    const registration = await Registration.findOne({ 
      registrationId: req.params.registrationId 
    });

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: 'Registration not found'
      });
    }

    console.log('📤 Resending email to:', registration.email);

    const studentResult = await sendEmail({
      to: registration.email,
      subject: `Registration Confirmed - ${registration.courseName} | ${registration.registrationId}`,
      html: generateStudentEmailTemplate(registration)
    });

    registration.emailSent = true;
    await registration.save();

    res.json({
      success: true,
      message: 'Email resent successfully',
      messageId: studentResult.messageId
    });

  } catch (error) {
    console.error('Resend email error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to resend email',
      error: error.message
    });
  }
});

module.exports = router;