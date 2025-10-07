const generateStudentEmailTemplate = (registration) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <title>Registration Confirmation</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        
        <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin-bottom: 20px;">
            <h2 style="color: #53cabcff; margin-top: 0;">Registration Confirmation</h2>
            <p>Dear ${registration.firstName} ${registration.lastName},</p>
            <p>Thank you for registering with <strong>Vyshnavi info Solutions</strong>!</p>
        </div>
        
        <div style="background-color: #fff; padding: 20px; border: 1px solid #dee2e6; border-radius: 5px; margin-bottom: 20px;">
            <h3 style="color: #70e1d4ff; margin-top: 0;">Your Registration Details</h3>
            <table style="width: 100%; border-collapse: collapse;">
                <tr style="border-bottom: 1px solid #eee;">
                    <td style="padding: 8px 0; font-weight: bold;">Registration ID:</td>
                    <td style="padding: 8px 0;">${registration.registrationId}</td>
                </tr>
                <tr style="border-bottom: 1px solid #eee;">
                    <td style="padding: 8px 0; font-weight: bold;">Course:</td>
                    <td style="padding: 8px 0;">${registration.courseName}</td>
                </tr>
                <tr>
                    <td style="padding: 8px 0; font-weight: bold;">Registration Date:</td>
                    <td style="padding: 8px 0;">${new Date(registration.createdAt).toLocaleDateString('en-IN')}</td>
                </tr>
            </table>
        </div>
        
        <div style="background-color: #e8f5e8; padding: 20px; border-radius: 5px; margin-bottom: 20px;">
            <h3 style="color: #74d9cdff; margin-top: 0;">What Happens Next?</h3>
            <ul style="margin: 0; padding-left: 20px;">
                <li>Our team will contact you within 24-48 hours</li>
                <li>Please keep your registration ID safe for future reference</li>
                <li>Bring necessary documents when visiting our center</li>
            </ul>
        </div>
        
        <div style="text-align: center; padding: 20px; border-top: 1px solid #dee2e6;">
            <p style="margin: 0; color: #6c757d;">
                For any queries, contact us at: <a href="mailto:aditi.devloper@gmail.com" style="color: #2c5530;">aditi.devloper@gmail.com</a>
            </p>
            <p style="margin: 10px 0 0 0; color: #6c757d;">
                <strong>Vyshnavi info Solutions</strong><br>
                Quality Education, Bright Future
            </p>
        </div>
        
    </body>
    </html>
  `;
};

const generateAdminEmailTemplate = (registration) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <title>New Registration</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        
        <h2 style="color: #dc3545;">New Course Registration</h2>
        <p style="background-color: #f8f9fa; padding: 10px; border-radius: 5px;">
            <strong>Registration ID:</strong> ${registration.registrationId}
        </p>
        
        <h3 style="color: #495057;">Student Information</h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr style="border-bottom: 1px solid #dee2e6;">
                <td style="padding: 8px 0; font-weight: bold; width: 30%;">Name:</td>
                <td style="padding: 8px 0;">${registration.firstName} ${registration.lastName}</td>
            </tr>
            <tr style="border-bottom: 1px solid #dee2e6;">
                <td style="padding: 8px 0; font-weight: bold;">Father/Spouse:</td>
                <td style="padding: 8px 0;">${registration.fatherSpouseName}</td>
            </tr>
            <tr style="border-bottom: 1px solid #dee2e6;">
                <td style="padding: 8px 0; font-weight: bold;">Date of Birth:</td>
                <td style="padding: 8px 0;">${new Date(registration.dob).toLocaleDateString('en-IN')}</td>
            </tr>
            <tr style="border-bottom: 1px solid #dee2e6;">
                <td style="padding: 8px 0; font-weight: bold;">Email:</td>
                <td style="padding: 8px 0;"><a href="mailto:${registration.email}">${registration.email}</a></td>
            </tr>
            <tr style="border-bottom: 1px solid #dee2e6;">
                <td style="padding: 8px 0; font-weight: bold;">Phone:</td>
                <td style="padding: 8px 0;">${registration.phone}</td>
            </tr>
            <tr style="border-bottom: 1px solid #dee2e6;">
                <td style="padding: 8px 0; font-weight: bold;">Address:</td>
                <td style="padding: 8px 0;">${registration.address}</td>
            </tr>
            <tr style="border-bottom: 1px solid #dee2e6;">
                <td style="padding: 8px 0; font-weight: bold;">Caste Category:</td>
                <td style="padding: 8px 0;">${registration.caste}</td>
            </tr>
            <tr style="border-bottom: 1px solid #dee2e6;">
                <td style="padding: 8px 0; font-weight: bold;">Qualification:</td>
                <td style="padding: 8px 0;">${registration.qualification}</td>
            </tr>
        </table>
        
        <h3 style="color: #495057;">Course Details</h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr style="border-bottom: 1px solid #dee2e6;">
                <td style="padding: 8px 0; font-weight: bold; width: 30%;">Course:</td>
                <td style="padding: 8px 0;">${registration.courseName}</td>
            </tr>
            <tr>
                <td style="padding: 8px 0; font-weight: bold;">Submitted:</td>
                <td style="padding: 8px 0;">${new Date(registration.createdAt).toLocaleString('en-IN')}</td>
            </tr>
        </table>
        
        ${registration.additionalInfo ? `
        <h3 style="color: #495057;">Additional Information</h3>
        <p style="background-color: #f8f9fa; padding: 15px; border-radius: 5px;">
            ${registration.additionalInfo}
        </p>
        ` : ''}
        
    </body>
    </html>
  `;
};

module.exports = { generateAdminEmailTemplate, generateStudentEmailTemplate };