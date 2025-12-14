const axios = require('axios');

exports.getToken = async (req, res) => {
    const { clientId, clientSecret, code, redirectUri } = req.body;

    if (!clientId || !clientSecret || !code || !redirectUri) {
        return res.status(400).json({ error: 'Missing required parameters' });
    }

    try {
        const params = new URLSearchParams({
            grant_type: 'authorization_code',
            client_id: clientId,
            client_secret: clientSecret,
            code: code,
            redirect_uri: redirectUri
        });

        const response = await axios.post(
            'https://api.soundcloud.com/oauth2/token',
            params,
            { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
        );

        res.json(response.data);
    } catch (error) {
        const errorDetails = error.response?.data || { message: error.message };
        console.error('SoundCloud token error:', errorDetails);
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
        const response = await axios.get('https://api.soundcloud.com/tracks', {
            params: {
                q: query,
                limit: 20,
                linked_partitioning: 1
            },
            headers: { 'Authorization': `OAuth ${accessToken}` }
        });

        res.json({ tracks: response.data });
    } catch (error) {
        const errorDetails = error.response?.data || { message: error.message };
        console.error('SoundCloud search error:', errorDetails);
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
        const response = await axios.post(
            'https://api.soundcloud.com/playlists',
            {
                playlist: {
                    title: title,
                    description: description || 'Imported from Spotify',
                    sharing: 'private'
                }
            },
            {
                headers: {
                    'Authorization': `OAuth ${accessToken}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        res.json({ playlistId: response.data.id, permalinkUrl: response.data.permalink_url });
    } catch (error) {
        const errorDetails = error.response?.data || { message: error.message };
        console.error('SoundCloud create playlist error:', errorDetails);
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
        const playlistResponse = await axios.get(`https://api.soundcloud.com/playlists/${playlistId}`, {
            headers: { 'Authorization': `OAuth ${accessToken}` }
        });

        const currentTracks = playlistResponse.data.tracks || [];
        const newTracks = [...currentTracks.map(t => ({ id: t.id })), { id: trackId }];

        await axios.put(
            `https://api.soundcloud.com/playlists/${playlistId}`,
            {
                playlist: {
                    tracks: newTracks
                }
            },
            {
                headers: {
                    'Authorization': `OAuth ${accessToken}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        res.json({ success: true });
    } catch (error) {
        const errorDetails = error.response?.data || { message: error.message };
        console.error('SoundCloud add to playlist error:', errorDetails);
        res.status(error.response?.status || 500).json({
            error: 'Failed to add track',
            details: errorDetails
        });
    }
};
