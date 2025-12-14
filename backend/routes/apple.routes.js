const express = require('express');
const router = express.Router();
const appleController = require('../controllers/appleController');

router.post('/developer-token', appleController.getDeveloperToken);
router.post('/search', appleController.search);
router.post('/create-playlist', appleController.createPlaylist);
router.post('/add-to-playlist', appleController.addToPlaylist);

module.exports = router;
