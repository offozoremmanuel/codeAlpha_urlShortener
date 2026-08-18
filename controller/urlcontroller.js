const { nanoid } = require('nanoid');
const Url = require('../models/urlModel');

const UrlController = {
    shortenUrl: async (req, res) => {
        try {
            const { originalUrl } = req.body;

            if (!originalUrl) {
                return res.status(400).json({ error: 'originalUrl is required in the request body.' });
            }

            try {
                new URL(originalUrl);
            } catch (err) {
                return res.status(400).json({ error: 'Invalid URL format.' });
            }

            const shortCode = nanoid(7);
            const PORT = process.env.PORT || 3000;

            const newUrl = new Url({
                shortCode,
                originalUrl
            });

            await newUrl.save();

            res.status(201).json({
                shortCode: shortCode,
                shortUrl: `http://localhost:${PORT}/${shortCode}`,
                originalUrl: originalUrl
            });
        } catch (err) {
            console.error(err);
            res.status(500).json({ error: 'Server error while saving URL.' });
        }
    },

    redirectUrl: async (req, res) => {
        try {
            const { shortCode } = req.params;

            const urlRecord = await Url.findOne({ shortCode });

            if (!urlRecord) {
                return res.status(404).json({ error: 'Short URL not found.' });
            }

            return res.redirect(urlRecord.originalUrl);
        } catch (err) {
            console.error(err);
            res.status(500).json({ error: 'Server error.' });
        }
    }
};

module.exports = UrlController;