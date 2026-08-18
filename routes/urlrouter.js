const express = require('express');
const router = express.Router();
const UrlController = require('../controller/urlController');

router.post('/api/shorten', UrlController.shortenUrl);
router.get('/:shortCode', UrlController.redirectUrl);

module.exports = router;