const axios = require('axios');

exports.getToken = async (req, res) => {
    const { clientId, clientSecret, code, redirectUri } = req.body;

    try {
        const response = await axios.post('https://accounts.spotify.com/api/token',
            new URLSearchParams({
                grant_type: 'authorization_code',
                code: code,
                redirect_uri: redirectUri,
                client_id: clientId,
                client_secret: clientSecret
            }), {
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
        }
        );

        res.json(response.data);
    } catch (error) {
        const errorDetails = error.response?.data || { message: error.message };
        console.error('Spotify token error:', errorDetails);
        res.status(error.response?.status || 500).json({
            error: 'Failed to get token',
            details: errorDetails
        });
    }
};

exports.getPlaylists = async (req, res) => {
    const { accessToken } = req.body;

    try {
        const playlists = [];
        let url = 'https://api.spotify.com/v1/me/playlists?limit=50';

        while (url) {
            const response = await axios.get(url, {
                headers: { 'Authorization': `Bearer ${accessToken}` }
            });

            playlists.push(...response.data.items);
            url = response.data.next;
        }

        const formatted = playlists.map(p => ({
            id: p.id,
            name: p.name,
            description: p.description,
            songs: p.tracks.total,
            image: p.images[0]?.url,
            owner: p.owner.display_name
        }));

        res.json({ playlists: formatted });
    } catch (error) {
        console.error('Spotify playlists error:', error.response?.data || error.message);
        res.status(error.response?.status || 500).json({
            error: 'Failed to fetch playlists'
        });
    }
};

exports.getLikedSongs = async (req, res) => {
    const { accessToken } = req.body;

    try {
        const tracks = [];
        let url = 'https://api.spotify.com/v1/me/tracks?limit=50';

        while (url) {
            const response = await axios.get(url, {
                headers: { 'Authorization': `Bearer ${accessToken}` }
            });

            tracks.push(...response.data.items);
            url = response.data.next;
        }

        const likedSongsPlaylist = {
            id: 'liked-songs',
            name: 'Beğenilen Şarkılar',
            description: 'Beğendiğiniz şarkılar',
            songs: tracks.length,
            image: tracks[0]?.track?.album?.images[0]?.url || null,
            owner: 'Sen',
            isLikedSongs: true
        };

        res.json({
            playlist: likedSongsPlaylist,
            total: tracks.length
        });
    } catch (error) {
        console.error('Spotify liked songs error:', error.response?.data || error.message);
        res.status(error.response?.status || 500).json({
            error: 'Failed to fetch liked songs'
        });
    }
};

exports.getPlaylistTracks = async (req, res) => {
    const { accessToken, playlistId } = req.body;

    try {
        const tracks = [];
        let url;

        if (playlistId === 'liked-songs') {
            url = 'https://api.spotify.com/v1/me/tracks?limit=50';
        } else {
            url = `https://api.spotify.com/v1/playlists/${playlistId}/tracks?limit=100`;
        }

        while (url) {
            const response = await axios.get(url, {
                headers: { 'Authorization': `Bearer ${accessToken}` }
            });

            tracks.push(...response.data.items);
            url = response.data.next;
        }

        const formatted = tracks
            .filter(item => item.track)
            .map(item => ({
                name: item.track.name,
                artists: item.track.artists.map(a => a.name),
                album: item.track.album.name,
                duration: item.track.duration_ms,
                isrc: item.track.external_ids?.isrc
            }));

        res.json({ tracks: formatted });
    } catch (error) {
        console.error('Spotify tracks error:', error.response?.data || error.message);
        res.status(error.response?.status || 500).json({
            error: 'Failed to fetch tracks'
        });
    }
};
