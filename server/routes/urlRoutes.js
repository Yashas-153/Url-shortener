const express = require('express');
const urlController = require('../controllers/urlController');

const router = express.Router();

router.get("/create-short-url", urlController.createShortUrl);

module.exports = router;


