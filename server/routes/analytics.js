const express = require('express');
const router = express.Router();
const { trackClick, getAnalytics } = require('../controllers/analyticsController');
const { protect } = require('../middleware/auth');

router.post('/track', trackClick);
router.get('/', protect, getAnalytics);

module.exports = router;
