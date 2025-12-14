const express = require('express');
const router = express.Router();
const deezerController = require('../controllers/deezerController');

router.post('/token', deezerController.getToken);
router.post('/search', deezerController.search);
router.post('/create-playlist', deezerController.createPlaylist);
router.post('/add-to-playlist', deezerController.addToPlaylist);

module.exports = router;
