const Analytics = require('../models/Analytics');
const Link = require('../models/Link');

// @desc    Track a click
// @route   POST /api/analytics/track
// @access  Public
const trackClick = async (req, res, next) => {
  try {
    const { linkId } = req.body;

    const link = await Link.findById(linkId);
    if (!link) {
      res.status(404);
      throw new Error('Link not found');
    }

    // Parse user agent for device/browser info
    const userAgent = req.headers['user-agent'] || '';
    let device = 'unknown';
    let browser = 'unknown';

    if (/mobile/i.test(userAgent)) device = 'mobile';
    else if (/tablet|ipad/i.test(userAgent)) device = 'tablet';
    else if (/windows|macintosh|linux/i.test(userAgent)) device = 'desktop';

    if (/chrome/i.test(userAgent)) browser = 'Chrome';
    else if (/firefox/i.test(userAgent)) browser = 'Firefox';
    else if (/safari/i.test(userAgent)) browser = 'Safari';
    else if (/edge/i.test(userAgent)) browser = 'Edge';

    await Analytics.create({
      link: linkId,
      user: link.user,
      referrer: req.headers.referer || 'direct',
      userAgent,
      device,
      browser,
    });

    // Increment click count on the link
    link.clicks += 1;
    await link.save();

    res.status(201).json({ success: true });
  } catch (error) {
    next(error);
  }
};

// @desc    Get analytics for logged-in user
// @route   GET /api/analytics
// @access  Private
const getAnalytics = async (req, res, next) => {
  try {
    const { period = '7d' } = req.query;

    let dateFilter;
    const now = new Date();
    switch (period) {
      case '24h':
        dateFilter = new Date(now.getTime() - 24 * 60 * 60 * 1000);
        break;
      case '7d':
        dateFilter = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case '30d':
        dateFilter = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      case '90d':
        dateFilter = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
        break;
      default:
        dateFilter = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    }

    // Get total clicks in period
    const totalClicks = await Analytics.countDocuments({
      user: req.user._id,
      createdAt: { $gte: dateFilter },
    });

    // Get clicks per day
    const clicksPerDay = await Analytics.aggregate([
      {
        $match: {
          user: req.user._id,
          createdAt: { $gte: dateFilter },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
          },
          clicks: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // Top links
    const topLinks = await Analytics.aggregate([
      {
        $match: {
          user: req.user._id,
          createdAt: { $gte: dateFilter },
        },
      },
      {
        $group: {
          _id: '$link',
          clicks: { $sum: 1 },
        },
      },
      { $sort: { clicks: -1 } },
      { $limit: 10 },
      {
        $lookup: {
          from: 'links',
          localField: '_id',
          foreignField: '_id',
          as: 'linkInfo',
        },
      },
      { $unwind: '$linkInfo' },
      {
        $project: {
          title: '$linkInfo.title',
          url: '$linkInfo.url',
          clicks: 1,
        },
      },
    ]);

    // Device breakdown
    const devices = await Analytics.aggregate([
      {
        $match: {
          user: req.user._id,
          createdAt: { $gte: dateFilter },
        },
      },
      {
        $group: {
          _id: '$device',
          count: { $sum: 1 },
        },
      },
    ]);

    // Browser breakdown
    const browsers = await Analytics.aggregate([
      {
        $match: {
          user: req.user._id,
          createdAt: { $gte: dateFilter },
        },
      },
      {
        $group: {
          _id: '$browser',
          count: { $sum: 1 },
        },
      },
    ]);

    // Referrer breakdown
    const referrers = await Analytics.aggregate([
      {
        $match: {
          user: req.user._id,
          createdAt: { $gte: dateFilter },
        },
      },
      {
        $group: {
          _id: '$referrer',
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]);

    res.json({
      totalClicks,
      clicksPerDay,
      topLinks,
      devices,
      browsers,
      referrers,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { trackClick, getAnalytics };
