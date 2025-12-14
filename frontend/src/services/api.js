const getApiUrl = () => {
    // Check if running on Vercel
    if (window.location.hostname.includes('vercel.app')) {
        return 'https://backend-delta-ten-26.vercel.app';
    }
    // Local development
    return process.env.REACT_APP_API_URL || 'http://localhost:3001';
};

const API_URL = getApiUrl().replace(/\/+$/, '').trim();

// --- Spotify ---
export const getSpotifyToken = async (data) => {
    const response = await fetch(`${API_URL}/api/spotify/token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return response.json();
};

export const getSpotifyPlaylists = async (accessToken) => {
    const response = await fetch(`${API_URL}/api/spotify/playlists`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessToken })
    });
    return response.json();
};

export const getSpotifyLikedSongs = async (accessToken) => {
    const response = await fetch(`${API_URL}/api/spotify/liked-songs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessToken })
    });
    return response.json();
};

export const getSpotifyPlaylistTracks = async (accessToken, playlistId) => {
    const response = await fetch(`${API_URL}/api/spotify/playlist-tracks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessToken, playlistId })
    });
    return response.json();
};

// --- YouTube ---
export const getYouTubeToken = async (data) => {
    const response = await fetch(`${API_URL}/api/youtube/token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return response; // Return raw response to check status
};

export const refreshYouTubeToken = async (data) => {
    const response = await fetch(`${API_URL}/api/youtube/refresh-token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return response;
};

export const searchYouTube = async (accessToken, query) => {
    const response = await fetch(`${API_URL}/api/youtube/search`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessToken, query })
    });
    return response;
};

export const createYouTubePlaylist = async (accessToken, name, description) => {
    const response = await fetch(`${API_URL}/api/youtube/create-playlist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessToken, name, description })
    });
    return response;
};

export const addToYouTubePlaylist = async (accessToken, playlistId, videoId) => {
    const response = await fetch(`${API_URL}/api/youtube/add-to-playlist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessToken, playlistId, videoId })
    });
    return response;
};

// --- Apple Music ---
export const getAppleDeveloperToken = async (data) => {
    const response = await fetch(`${API_URL}/api/apple/developer-token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return response;
};

export const searchAppleMusic = async (developerToken, musicUserToken, query) => {
    const response = await fetch(`${API_URL}/api/apple/search`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ developerToken, musicUserToken, query })
    });
    return response;
};

export const createApplePlaylist = async (developerToken, musicUserToken, name, description) => {
    const response = await fetch(`${API_URL}/api/apple/create-playlist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ developerToken, musicUserToken, name, description })
    });
    return response;
};

export const addToApplePlaylist = async (developerToken, musicUserToken, playlistId, songId) => {
    const response = await fetch(`${API_URL}/api/apple/add-to-playlist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ developerToken, musicUserToken, playlistId, songId })
    });
    return response;
};

// --- SoundCloud ---
export const getSoundCloudToken = async (data) => {
    const response = await fetch(`${API_URL}/api/soundcloud/token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return response;
};

export const searchSoundCloud = async (accessToken, query) => {
    const response = await fetch(`${API_URL}/api/soundcloud/search`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessToken, query })
    });
    return response;
};

export const createSoundCloudPlaylist = async (accessToken, title, description) => {
    const response = await fetch(`${API_URL}/api/soundcloud/create-playlist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessToken, title, description })
    });
    return response;
};

export const addToSoundCloudPlaylist = async (accessToken, playlistId, trackId) => {
    const response = await fetch(`${API_URL}/api/soundcloud/add-to-playlist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessToken, playlistId, trackId })
    });
    return response;
};

// --- Deezer ---
export const getDeezerToken = async (data) => {
    const response = await fetch(`${API_URL}/api/deezer/token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return response;
};

export const searchDeezer = async (accessToken, query) => {
    const response = await fetch(`${API_URL}/api/deezer/search`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessToken, query })
    });
    return response;
};

export const createDeezerPlaylist = async (accessToken, title, description) => {
    const response = await fetch(`${API_URL}/api/deezer/create-playlist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessToken, title, description })
    });
    return response;
};

export const addToDeezerPlaylist = async (accessToken, playlistId, trackId) => {
    const response = await fetch(`${API_URL}/api/deezer/add-to-playlist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessToken, playlistId, trackId })
    });
    return response;
};
