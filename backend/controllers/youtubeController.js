const axios = require('axios');

exports.getToken = async (req, res) => {
    const { clientId, clientSecret, code, redirectUri } = req.body;

    if (!clientId || !clientSecret || !code || !redirectUri) {
        return res.status(400).json({ error: 'Missing required parameters' });
    }

    try {
        const params = new URLSearchParams({
            code: code,
            client_id: clientId,
            client_secret: clientSecret,
            redirect_uri: redirectUri,
            grant_type: 'authorization_code'
        });

        const response = await axios.post(
            'https://oauth2.googleapis.com/token',
            params,
            { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
        );

        res.json(response.data);
    } catch (error) {
        const errorDetails = error.response?.data || { message: error.message };
        console.error('YouTube token error:', errorDetails);

        let errorMessage = 'Failed to get token';
        if (errorDetails.error === 'invalid_client') {
            errorMessage = 'Invalid Client ID or Secret.';
        } else if (errorDetails.error === 'invalid_grant') {
            errorMessage = 'Invalid authorization code.';
        }

        res.status(error.response?.status || 500).json({
            error: errorMessage,
            details: errorDetails
        });
    }
};

exports.refreshToken = async (req, res) => {
    const { clientId, clientSecret, refreshToken } = req.body;

    if (!refreshToken) {
        return res.status(400).json({ error: 'Refresh token required' });
    }

    try {
        const response = await axios.post(
            'https://oauth2.googleapis.com/token',
            new URLSearchParams({
                client_id: clientId,
                client_secret: clientSecret,
                refresh_token: refreshToken,
                grant_type: 'refresh_token'
            }),
            { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
        );

        res.json(response.data);
    } catch (error) {
        const errorDetails = error.response?.data || { message: error.message };
        console.error('YouTube refresh token error:', errorDetails);
        res.status(error.response?.status || 500).json({
            error: 'Failed to refresh token',
            details: errorDetails
        });
    }
};

exports.search = async (req, res) => {
    const { accessToken, query } = req.body;

    if (!accessToken || !query) {
        return res.status(400).json({ error: 'Access token and query required' });
    }

    try {
        const response = await axios.get('https://www.googleapis.com/youtube/v3/search', {
            params: {
                part: 'snippet',
                q: query,
                type: 'video',
                videoCategoryId: '10', // Music
                maxResults: 5
            },
            headers: { 'Authorization': `Bearer ${accessToken}` }
        });

        res.json(response.data);
    } catch (error) {
        const errorDetails = error.response?.data || { message: error.message };
        console.error('YouTube search error:', errorDetails);
        res.status(error.response?.status || 500).json({
            error: 'Search failed',
            details: errorDetails
        });
    }
};

exports.createPlaylist = async (req, res) => {
    const { accessToken, name, description } = req.body;

    if (!accessToken) {
        return res.status(400).json({ error: 'Access token required' });
    }

    try {
        const response = await axios.post(
            'https://www.googleapis.com/youtube/v3/playlists?part=snippet,status',
            {
                snippet: {
                    title: name,
                    description: description || 'Imported from Spotify'
                },
                status: {
                    privacyStatus: 'private'
                }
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
        console.error('YouTube create playlist error:', errorDetails);
        res.status(error.response?.status || 500).json({
            error: 'Failed to create playlist',
            details: errorDetails
        });
    }
};

exports.addToPlaylist = async (req, res) => {
    const { accessToken, playlistId, videoId } = req.body;

    if (!accessToken || !playlistId || !videoId) {
        return res.status(400).json({ error: 'Missing required parameters' });
    }

    try {
        const response = await axios.post(
            'https://www.googleapis.com/youtube/v3/playlistItems?part=snippet',
            {
                snippet: {
                    playlistId: playlistId,
                    resourceId: {
                        kind: 'youtube#video',
                        videoId: videoId
                    }
                }
            },
            {
                headers: {
                    'Authorization': `Bearer ${accessToken}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        res.json({ success: true, itemId: response.data.id });
    } catch (error) {
        const errorDetails = error.response?.data || { message: error.message };
        console.error('YouTube add to playlist error:', errorDetails);

        let errorMessage = 'Failed to add track';
        if (error.response?.status === 403) errorMessage = 'API quota exceeded or forbidden';
        if (error.response?.status === 429) errorMessage = 'Too many requests';

        res.status(error.response?.status || 500).json({
            error: errorMessage,
            details: errorDetails
        });
    }
};
