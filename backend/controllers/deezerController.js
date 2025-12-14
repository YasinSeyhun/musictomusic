const axios = require('axios');

exports.getToken = async (req, res) => {
    const { appId, appSecret, code, redirectUri } = req.body;

    if (!appId || !appSecret || !code || !redirectUri) {
        return res.status(400).json({ error: 'Missing required parameters' });
    }

    try {
        const response = await axios.get('https://connect.deezer.com/oauth/access_token.php', {
            params: {
                app_id: appId,
                secret: appSecret,
                code: code,
                output: 'json'
            }
        });

        const tokenData = typeof response.data === 'string'
            ? JSON.parse(response.data.replace(/access_token=([^&]+)/, '{"access_token":"$1"').replace(/expires=(\d+)/, ',"expires":$1}'))
            : response.data;

        res.json(tokenData);
    } catch (error) {
        const errorDetails = error.response?.data || { message: error.message };
        console.error('Deezer token error:', errorDetails);
        res.status(error.response?.status || 500).json({
            error: 'Failed to get token',
            details: errorDetails
        });
    }
};

exports.search = async (req, res) => {
    const { accessToken, query } = req.body;

    if (!accessToken || !query) {
        return res.status(400).json({ error: 'Missing required parameters' });
    }

    try {
        const response = await axios.get('https://api.deezer.com/search', {
            params: {
                q: query,
                limit: 25
            },
            headers: { 'Authorization': `Bearer ${accessToken}` }
        });

        res.json(response.data);
    } catch (error) {
        const errorDetails = error.response?.data || { message: error.message };
        console.error('Deezer search error:', errorDetails);
        res.status(error.response?.status || 500).json({
            error: 'Search failed',
            details: errorDetails
        });
    }
};

exports.createPlaylist = async (req, res) => {
    const { accessToken, title, description } = req.body;

    if (!accessToken || !title) {
        return res.status(400).json({ error: 'Missing required parameters' });
    }

    try {
        const userResponse = await axios.get('https://api.deezer.com/user/me', {
            headers: { 'Authorization': `Bearer ${accessToken}` }
        });

        const userId = userResponse.data.id;

        const response = await axios.post(
            `https://api.deezer.com/user/${userId}/playlists`,
            {
                title: title,
                description: description || 'Imported from Spotify'
            },
            {
                headers: {
                    'Authorization': `Bearer ${accessToken}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        res.json({ playlistId: response.data.id });
    } catch (error) {
        const errorDetails = error.response?.data || { message: error.message };
        console.error('Deezer create playlist error:', errorDetails);
        res.status(error.response?.status || 500).json({
            error: 'Failed to create playlist',
            details: errorDetails
        });
    }
};

exports.addToPlaylist = async (req, res) => {
    const { accessToken, playlistId, trackId } = req.body;

    if (!accessToken || !playlistId || !trackId) {
        return res.status(400).json({ error: 'Missing required parameters' });
    }

    try {
        await axios.post(
            `https://api.deezer.com/playlist/${playlistId}/tracks`,
            {
                songs: [trackId]
            },
            {
                headers: {
                    'Authorization': `Bearer ${accessToken}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        res.json({ success: true });
    } catch (error) {
        const errorDetails = error.response?.data || { message: error.message };
        console.error('Deezer add to playlist error:', errorDetails);
        res.status(error.response?.status || 500).json({
            error: 'Failed to add track',
            details: errorDetails
        });
    }
};
