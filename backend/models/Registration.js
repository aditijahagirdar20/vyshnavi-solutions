const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, required: true, trim: true },
  fatherSpouseName: { type: String, required: true, trim: true },
  dob: { type: Date, required: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  phone: { type: String, required: true, trim: true },
  address: { type: String, required: true, trim: true },
  caste: { 
    type: String, 
    required: true, 
    enum: ['GM', 'SC', 'ST', 'CAT-1', '2A', '2B', '3A', '3B'] 
  },
  qualification: { 
    type: String, 
    required: true, 
    enum: ['10th', '12th', 'Diploma', 'Bachelors', 'Masters', 'Other'] 
  },
  courseName: { type: String, required: true, trim: true },
  additionalInfo: { type: String, trim: true },
  registrationId: {
    type: String,
    unique: true,
    default: function() {
      const timestamp = Date.now().toString(36);
      const random = Math.random().toString(36).substring(2, 8);
      return `VYS-${timestamp}-${random}`.toUpperCase();
    }
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled'],
    default: 'pending'
  },
  emailSent: { type: Boolean, default: false }
}, {
  timestamps: true
});

module.exports = mongoose.model('Registration', registrationSchema);