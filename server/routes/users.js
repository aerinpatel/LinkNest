const express = require('express');
const router = express.Router();
const {
  updateProfile,
  getUserByUsername,
  checkUsername,
} = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.put('/profile', protect, updateProfile);
router.get('/check/:username', checkUsername);
router.get('/:username', getUserByUsername);

module.exports = router;
