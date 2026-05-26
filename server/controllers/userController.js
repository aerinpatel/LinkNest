const User = require('../models/User');

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    const { name, bio, avatar, theme, themeConfig, socialLinks, username } = req.body;

    // Check if username is being changed and is unique
    if (username && username !== user.username) {
      const existing = await User.findOne({ username });
      if (existing) {
        res.status(400);
        throw new Error('Username already taken');
      }
      user.username = username;
    }

    if (name) user.name = name;
    if (bio !== undefined) user.bio = bio;
    if (avatar !== undefined) user.avatar = avatar;
    if (theme) user.theme = theme;
    if (themeConfig) user.themeConfig = { ...user.themeConfig, ...themeConfig };
    if (socialLinks) user.socialLinks = { ...user.socialLinks, ...socialLinks };

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      username: updatedUser.username,
      email: updatedUser.email,
      bio: updatedUser.bio,
      avatar: updatedUser.avatar,
      theme: updatedUser.theme,
      themeConfig: updatedUser.themeConfig,
      socialLinks: updatedUser.socialLinks,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user profile by username (public)
// @route   GET /api/users/:username
// @access  Public
const getUserByUsername = async (req, res, next) => {
  try {
    const user = await User.findOne({ username: req.params.username });

    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    res.json({
      name: user.name,
      username: user.username,
      bio: user.bio,
      avatar: user.avatar,
      theme: user.theme,
      themeConfig: user.themeConfig,
      socialLinks: user.socialLinks,
      totalViews: user.totalViews,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Check if username is available
// @route   GET /api/users/check/:username
// @access  Public
const checkUsername = async (req, res, next) => {
  try {
    const user = await User.findOne({ username: req.params.username });
    res.json({ available: !user });
  } catch (error) {
    next(error);
  }
};

module.exports = { updateProfile, getUserByUsername, checkUsername };
