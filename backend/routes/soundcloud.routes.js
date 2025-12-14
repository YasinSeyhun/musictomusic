const express = require('express');
const router = express.Router();
const soundcloudController = require('../controllers/soundcloudController');

router.post('/token', soundcloudController.getToken);
router.post('/search', soundcloudController.search);
router.post('/create-playlist', soundcloudController.createPlaylist);
router.post('/add-to-playlist', soundcloudController.addToPlaylist);

module.exports = router;
