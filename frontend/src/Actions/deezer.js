const API = process.env.REACT_APP_API_URL;

// Rezz, deadmau5 - Hypnocurrency
export const DEEZER_TRACK_ID = 3328074781;

/**
 * Fetches the 30 second Deezer preview (mp3) for a track
 * @param {number} trackId - Deezer track id
 * @returns {Promise<ArrayBuffer>} encoded audio, ready for decodeAudioData
 */
export const fetchDeezerPreview = async (trackId) => {
    const trackResponse = await fetch(`${API}/deezer/track/${trackId}`);
    if (!trackResponse.ok) {
        throw new Error(`Deezer track lookup failed: ${trackResponse.status}`);
    }
    const { preview } = await trackResponse.json();

    const audioResponse = await fetch(preview);
    if (!audioResponse.ok) {
        throw new Error(`Deezer preview failed: ${audioResponse.status}`);
    }
    return audioResponse.arrayBuffer();
};
