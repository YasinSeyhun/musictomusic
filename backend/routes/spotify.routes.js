const express = require('express');
const router = express.Router();
const spotifyController = require('../controllers/spotifyController');

router.post('/token', spotifyController.getToken);
router.post('/playlists', spotifyController.getPlaylists);
router.post('/liked-songs', spotifyController.getLikedSongs);
router.post('/playlist-tracks', spotifyController.getPlaylistTracks);

module.exports = router;
