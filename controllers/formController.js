const Submission = require('../models/Submission');

// @desc    Submit a form
// @route   POST /api/v1/forms/submit
// @access  Public
exports.submitForm = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    const submission = await Submission.create({
      name,
      email,
      message,
    });

    res.status(201).json({
      success: true,
      data: submission,
    });
  } catch (error) {
    // Handle validation errors
    if (error.name === 'ValidationError') {
        const messages = Object.values(error.errors).map(val => val.message);
        return res.status(400).json({ success: false, error: messages.join(', ') });
    }
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};
