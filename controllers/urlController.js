const shortid = require('shortid');
const Url = require('../models/url');

exports.shorten = async (req, res) => {
  try {
    const { originalUrl } = req.body;
    const shortCode = shortid.generate();

    const url = await Url.create({
      originalUrl,
      shortCode,
      user: req.user.id
    });

    res.json({
      shortUrl: `${process.env.BASE_URL}/${shortCode}`,
      originalUrl,
      shortCode,
      clicks: 0
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyUrls = async (req, res) => {
  try {
    const urls = await Url.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(urls);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteUrl = async (req, res) => {
  try {
    await Url.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    res.json({ message: 'URL deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.redirect = async (req, res) => {
  try {
    const url = await Url.findOneAndUpdate(
      { shortCode: req.params.code },
      { $inc: { clicks: 1 } },
      { new: true }
    );

    if (!url) return res.status(404).json({ message: 'URL not found' });
    res.redirect(url.originalUrl);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};