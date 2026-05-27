const express = require('express');
const { getSubmissions } = require('../controllers/adminController');
const { protectAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/submissions', protectAdmin, getSubmissions);

module.exports = router;
