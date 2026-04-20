const express = require('express');
const urlController = require('../controllers/urlController');

const router = express.Router();

router.post("/new-url", urlController.createShortUrl);
router.get("/get-click-count/:shortCode", urlController.getClickCount);
router.delete("/:shortCode", urlController.deleteShortUrl);

module.exports = router;


