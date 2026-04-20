const {get} = require('mongoose');
const urlModel = require('../models/UrlSchema');


const getOriginalUrl = async (req, res) => {
    try {
        const { shortUrl } = req.params;
        console.log("Short URL received:", shortUrl);

        const urlEntry = await urlModel.findOne({ shortCode: shortUrl });
        if (!urlEntry) {
            return res.status(404).json({ error: "Short URL not found" });
        }
        await(urlModel.findOneAndUpdate({ shortCode: shortUrl }, { $inc: { clicks: 1 } }));
        

        return res.json({ originalUrl: urlEntry.originalUrl });
    } 
    catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Error retrieving original URL" });
    }
}

module.exports = { getOriginalUrl };