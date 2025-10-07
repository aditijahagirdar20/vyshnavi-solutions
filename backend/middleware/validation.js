const { body, validationResult } = require('express-validator');

const registrationValidation = [
  body('firstName').notEmpty().trim().withMessage('First name is required'),
  body('lastName').notEmpty().trim().withMessage('Last name is required'),
  body('fatherSpouseName').notEmpty().trim().withMessage('Father/Spouse name is required'),
  body('dob').isISO8601().withMessage('Valid date of birth is required'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Valid email is required')
    .custom(async (email) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        throw new Error('Please enter a valid email address');
      }
      return true;
    }),
  body('phone').notEmpty().trim().withMessage('Phone number is required'),
  body('address').notEmpty().trim().withMessage('Address is required'),
  body('caste').isIn(['GM', 'SC', 'ST', 'CAT-1', '2A', '2B', '3A', '3B']).withMessage('Valid caste category is required'),
  body('qualification').isIn(['10th', '12th', 'Diploma', 'Bachelors', 'Masters', 'Other']).withMessage('Valid qualification is required'),
  body('courseName').notEmpty().trim().withMessage('Course name is required')
  // REMOVED certification validation
];

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    console.log('Validation errors:', errors.array());
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

module.exports = { registrationValidation, handleValidationErrors };