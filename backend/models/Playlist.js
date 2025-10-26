const mongoose = require('mongoose');

const SongSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    artist: String,
    url: String
  },
  { timestamps: true }
);

const PlaylistSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    songs: [SongSchema]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Playlist', PlaylistSchema);
