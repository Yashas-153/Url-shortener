const currentStrategy = require('../config/currentStrategy');
const UrlShortenerService = require('../services/UrlShortnerService');
const urlModel = require('../models/UrlSchema');
const getNextSequence = require('../utils/sequenceGenerator');
const { get } = require('mongoose');

const urlShortenerService = new UrlShortenerService(currentStrategy);

const createShortUrl = async (req, res) => {
    try {
        const { originalUrl } = req.body;

        if (!originalUrl) {
            return res.status(400).json({ error: "Missing originalUrl" });
        }

        const id = await getNextSequence('url');

        const shortCode = urlShortenerService.shorten(originalUrl, { id });
        console.log("Generated short code:", shortCode);
        await urlModel.create({
            originalUrl: originalUrl,
            shortCode,
            seqId: id
        });

        const fullurl = `${process.env.PREFIX_URL}${shortCode}`;
        return res.json({
            success:true,
            data:{
                shortUrl: fullurl
            }
        });

    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            error: "Error creating short URL"
        });
    }
};

const getClickCount = async (req, res) => {
    try {
        const { shortCode } = req.params;

        const urlEntry = await urlModel.findOne({ shortCode });

        if (!urlEntry) {
            return res.status(404).json({ error: "Short URL not found" });
        }

        return res.json({ 
            success: true,
            data:{
                clickCount: urlEntry.clicks 
            }
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            error: "Error fetching click count"
        });
    }
}


const deleteShortUrl = async (req, res) => {
    try {
        const { shortCode } = req.params;

        const urlEntry = await urlModel.findOneAndDelete({ shortCode });

        if (!urlEntry) {
            return res.status(404).json({ error: "Short URL not found" });
        }

        return res.json({ success: true, message: "Short URL deleted successfully" });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            error: "Error deleting short URL"
        });
    }
}

module.exports = { createShortUrl, getClickCount, deleteShortUrl };