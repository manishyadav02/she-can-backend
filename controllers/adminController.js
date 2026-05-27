const Submission = require('../models/Submission');

// @desc    Get all submissions
// @route   GET /api/v1/admin/submissions
// @access  Private/Admin
exports.getSubmissions = async (req, res, next) => {
  try {
    const submissions = await Submission.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: submissions.length,
      data: submissions,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};
