const currentStrategy = require('../config/currentStrategy');
const UrlShortenerService = require('../services/UrlShortnerService');
const urlModel = require('../models/UrlSchema');
const getNextSequence = require('../utils/sequenceGenerator');

const urlShortenerService = new UrlShortenerService(currentStrategy);

const createShortUrl = async (req, res) => {
  try {
    const { longUrl } = req.query;

    if (!longUrl) {
      return res.status(400).json({ error: "Missing longUrl" });
    }

    const id = await getNextSequence('url');

    const shortCode = urlShortenerService.shorten(longUrl, { id });

    await urlModel.create({
      originalUrl: longUrl,
      shortCode,
      seqId: id
    });

    return res.json({
      shortUrl: shortCode
    });

    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Error creating short URL"
        });
    }
};

module.exports = { createShortUrl };