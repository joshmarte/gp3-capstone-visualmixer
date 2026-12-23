const express = require("express");
const deezer = express.Router();

// Deezer's API doesn't allow cross-origin browser requests, so look tracks up here.
// Preview URLs are signed and expire, so they must be fetched fresh, not stored.
deezer.get("/track/:id", async (req, res) => {
    const { id } = req.params;
    if (!/^\d+$/.test(id)) {
        return res.status(400).json({ error: "Invalid track id" });
    }

    try {
        const response = await fetch(`https://api.deezer.com/track/${id}`, {
            signal: AbortSignal.timeout(10000),
        });
        if (!response.ok) throw new Error(`Deezer returned ${response.status}`);

        // Deezer reports errors in the body with a 200 status
        const track = await response.json();
        if (track.error?.code === 800 || (!track.error && !track.preview)) {
            return res.status(404).json({ error: "No preview available" });
        }
        if (track.error) throw new Error(track.error.message);

        res.status(200).json({
            id: track.id,
            title: track.title,
            artist: track.artist.name,
            link: track.link,
            preview: track.preview,
        });
    } catch (err) {
        console.log(err);
        res.status(502).json({ error: "Could not reach Deezer" });
    }
});

module.exports = deezer;
