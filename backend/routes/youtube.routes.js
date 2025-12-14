const express = require('express');
const router = express.Router();
const youtubeController = require('../controllers/youtubeController');

router.post('/token', youtubeController.getToken);
router.post('/refresh-token', youtubeController.refreshToken);
router.post('/search', youtubeController.search);
router.post('/create-playlist', youtubeController.createPlaylist);
router.post('/add-to-playlist', youtubeController.addToPlaylist);

module.exports = router;
