const express = require('express');
const router = express.Router();
const {
  getLinks,
  createLink,
  updateLink,
  deleteLink,
  reorderLinks,
  getPublicLinks,
} = require('../controllers/linkController');
const { protect } = require('../middleware/auth');

// Public routes
router.get('/public/:username', getPublicLinks);

// Protected routes
router.route('/').get(protect, getLinks).post(protect, createLink);
router.put('/reorder', protect, reorderLinks);
router.route('/:id').put(protect, updateLink).delete(protect, deleteLink);

module.exports = router;
