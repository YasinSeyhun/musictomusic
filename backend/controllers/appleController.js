const axios = require('axios');
const jwt = require('jsonwebtoken');

exports.getDeveloperToken = async (req, res) => {
    const { teamId, keyId, privateKey } = req.body;

    if (!teamId || !keyId || !privateKey) {
        return res.status(400).json({ error: 'Missing required parameters' });
    }

    try {
        const token = jwt.sign(
            {},
            privateKey.replace(/\\n/g, '\n'),
            {
                algorithm: 'ES256',
                expiresIn: '180d',
                issuer: teamId,
                header: {
                    alg: 'ES256',
                    kid: keyId
                }
            }
        );

        res.json({ developerToken: token });
    } catch (error) {
        console.error('Apple Music developer token error:', error.message);
        res.status(500).json({
            error: 'Failed to create developer token',
            details: error.message
        });
    }
};

exports.search = async (req, res) => {
    const { developerToken, musicUserToken, query } = req.body;

    if (!developerToken || !query) {
        return res.status(400).json({ error: 'Missing required parameters' });
    }

    try {
        const headers = {
            'Authorization': `Bearer ${developerToken}`,
            'Content-Type': 'application/json'
        };

        if (musicUserToken) {
            headers['Music-User-Token'] = musicUserToken;
        }

        const response = await axios.get('https://api.music.apple.com/v1/catalog/us/search', {
            params: {
                term: query,
                types: 'songs',
                limit: 25
            },
            headers: headers
        });

        res.json(response.data);
    } catch (error) {
        const errorDetails = error.response?.data || { message: error.message };
        console.error('Apple Music search error:', errorDetails);
        res.status(error.response?.status || 500).json({
            error: 'Search failed',
            details: errorDetails
        });
    }
};

exports.createPlaylist = async (req, res) => {
    const { developerToken, musicUserToken, name, description } = req.body;

    if (!developerToken || !musicUserToken || !name) {
        return res.status(400).json({ error: 'Missing required parameters' });
    }

    try {
        const response = await axios.post(
            `https://api.music.apple.com/v1/me/library/playlists`,
            {
                attributes: {
                    name: name,
                    description: description || 'Imported from Spotify'
                }
            },
            {
                headers: {
                    'Authorization': `Bearer ${developerToken}`,
                    'Music-User-Token': musicUserToken,
                    'Content-Type': 'application/json'
                }
            }
        );

        const playlistId = response.data.data[0].id;
        res.json({ playlistId: playlistId });
    } catch (error) {
        const errorDetails = error.response?.data || { message: error.message };
        console.error('Apple Music create playlist error:', errorDetails);
        res.status(error.response?.status || 500).json({
            error: 'Failed to create playlist',
            details: errorDetails
        });
    }
};

exports.addToPlaylist = async (req, res) => {
    const { developerToken, musicUserToken, playlistId, songId } = req.body;

    if (!developerToken || !musicUserToken || !playlistId || !songId) {
        return res.status(400).json({ error: 'Missing required parameters' });
    }

    try {
        const response = await axios.post(
            `https://api.music.apple.com/v1/me/library/playlists/${playlistId}/tracks`,
            {
                data: [{
                    id: songId,
                    type: 'songs'
                }]
            },
            {
                headers: {
                    'Authorization': `Bearer ${developerToken}`,
                    'Music-User-Token': musicUserToken,
                    'Content-Type': 'application/json'
                }
            }
        );

        res.json({ success: true });
    } catch (error) {
        const errorDetails = error.response?.data || { message: error.message };
        console.error('Apple Music add to playlist error:', errorDetails);

        let errorMessage = 'Failed to add track';
        if (error.response?.status === 403) errorMessage = 'API quota exceeded or forbidden';
        if (error.response?.status === 429) errorMessage = 'Too many requests';
        if (errorDetails.errors?.[0]?.detail) errorMessage = errorDetails.errors[0].detail;

        res.status(error.response?.status || 500).json({
            error: errorMessage,
            details: errorDetails
        });
    }
};
