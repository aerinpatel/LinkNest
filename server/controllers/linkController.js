const Link = require('../models/Link');
const Analytics = require('../models/Analytics');

// @desc    Get all links for logged-in user
// @route   GET /api/links
// @access  Private
const getLinks = async (req, res, next) => {
  try {
    const links = await Link.find({ user: req.user._id }).sort({ order: 1 });
    res.json(links);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a link
// @route   POST /api/links
// @access  Private
const createLink = async (req, res, next) => {
  try {
    const { title, url, icon, thumbnail } = req.body;

    // Get the highest order number
    const lastLink = await Link.findOne({ user: req.user._id }).sort({ order: -1 });
    const order = lastLink ? lastLink.order + 1 : 0;

    const link = await Link.create({
      user: req.user._id,
      title,
      url,
      icon: icon || 'link',
      thumbnail: thumbnail || '',
      order,
    });

    res.status(201).json(link);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a link
// @route   PUT /api/links/:id
// @access  Private
const updateLink = async (req, res, next) => {
  try {
    let link = await Link.findById(req.params.id);

    if (!link) {
      res.status(404);
      throw new Error('Link not found');
    }

    // Verify ownership
    if (link.user.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('Not authorized to update this link');
    }

    link = await Link.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json(link);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a link
// @route   DELETE /api/links/:id
// @access  Private
const deleteLink = async (req, res, next) => {
  try {
    const link = await Link.findById(req.params.id);

    if (!link) {
      res.status(404);
      throw new Error('Link not found');
    }

    // Verify ownership
    if (link.user.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('Not authorized to delete this link');
    }

    await link.deleteOne();

    // Also delete analytics for this link
    await Analytics.deleteMany({ link: req.params.id });

    res.json({ message: 'Link removed' });
  } catch (error) {
    next(error);
  }
};

// @desc    Reorder links
// @route   PUT /api/links/reorder
// @access  Private
const reorderLinks = async (req, res, next) => {
  try {
    const { orderedIds } = req.body;

    const updatePromises = orderedIds.map((id, index) =>
      Link.findOneAndUpdate(
        { _id: id, user: req.user._id },
        { order: index },
        { new: true }
      )
    );

    await Promise.all(updatePromises);

    const links = await Link.find({ user: req.user._id }).sort({ order: 1 });
    res.json(links);
  } catch (error) {
    next(error);
  }
};

// @desc    Get links for a public profile
// @route   GET /api/links/public/:username
// @access  Public
const getPublicLinks = async (req, res, next) => {
  try {
    const User = require('../models/User');
    const user = await User.findOne({ username: req.params.username });

    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    // Increment profile views
    user.totalViews += 1;
    await user.save({ validateBeforeSave: false });

    const links = await Link.find({ user: user._id, enabled: true }).sort({ order: 1 });

    res.json({
      user: {
        name: user.name,
        username: user.username,
        bio: user.bio,
        avatar: user.avatar,
        theme: user.theme,
        themeConfig: user.themeConfig,
        socialLinks: user.socialLinks,
        totalViews: user.totalViews,
      },
      links,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getLinks,
  createLink,
  updateLink,
  deleteLink,
  reorderLinks,
  getPublicLinks,
};
