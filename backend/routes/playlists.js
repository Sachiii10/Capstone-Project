const express = require('express');
const router = express.Router();
const Playlist = require('../models/Playlist');
const mongoose = require('mongoose');

// GET /api/playlists - get all playlists
router.get('/', async (req, res) => {
  try {
    const playlists = await Playlist.find().sort({ _id: -1 });
    res.json(playlists);
  } catch (err) {
    console.error('Error fetching playlists:', err);
    res.status(500).json({ error: 'Server error fetching playlists' });
  }
});

// POST /api/playlists - create a new playlist
router.post('/', async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title) return res.status(400).json({ error: 'Title is required' });
    const p = new Playlist({ title, description });
    const saved = await p.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error('Error creating playlist:', err);
    res.status(500).json({ error: 'Server error creating playlist' });
  }
});

// PUT /api/playlists/:id - edit playlist title/description
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ error: 'Invalid id' });
    const { title, description } = req.body;
    const updated = await Playlist.findByIdAndUpdate(
      id,
      { $set: { title, description } },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: 'Playlist not found' });
    res.json(updated);
  } catch (err) {
    console.error('Error updating playlist:', err);
    res.status(500).json({ error: 'Server error updating playlist' });
  }
});

// DELETE /api/playlists/:id - delete playlist
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ error: 'Invalid id' });
    const removed = await Playlist.findByIdAndDelete(id);
    if (!removed) return res.status(404).json({ error: 'Playlist not found' });
    res.json({ message: 'Playlist deleted' });
  } catch (err) {
    console.error('Error deleting playlist:', err);
    res.status(500).json({ error: 'Server error deleting playlist' });
  }
});

// POST /api/playlists/:id/song - add a song
router.post('/:id/song', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, artist, url } = req.body;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ error: 'Invalid id' });
    if (!title) return res.status(400).json({ error: 'Song title is required' });
    const playlist = await Playlist.findById(id);
    if (!playlist) return res.status(404).json({ error: 'Playlist not found' });
    const song = { title, artist, url };
    playlist.songs.push(song);
    await playlist.save();
    res.status(201).json(playlist);
  } catch (err) {
    console.error('Error adding song:', err);
    res.status(500).json({ error: 'Server error adding song' });
  }
});

// DELETE /api/playlists/:id/song/:songId - remove a song
router.delete('/:id/song/:songId', async (req, res) => {
  try {
    const { id, songId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ error: 'Invalid playlist id' });
    const playlist = await Playlist.findById(id);
    if (!playlist) return res.status(404).json({ error: 'Playlist not found' });
    const song = playlist.songs.id(songId);
    if (!song) return res.status(404).json({ error: 'Song not found' });
    song.remove();
    await playlist.save();
    res.json(playlist);
  } catch (err) {
    console.error('Error removing song:', err);
    res.status(500).json({ error: 'Server error removing song' });
  }
});

module.exports = router;
