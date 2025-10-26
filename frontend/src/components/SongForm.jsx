import React, { useState } from 'react';

export default function SongForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [url, setUrl] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({ title: title.trim(), artist: artist.trim(), url: url.trim() });
    setTitle('');
    setArtist('');
    setUrl('');
  };

  return (
    <form onSubmit={submit} className="space-y-2">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Song title"
        className="w-full border rounded-md px-2 py-1"
      />
      <input
        value={artist}
        onChange={(e) => setArtist(e.target.value)}
        placeholder="Artist"
        className="w-full border rounded-md px-2 py-1"
      />
      <input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Link (optional)"
        className="w-full border rounded-md px-2 py-1"
      />
      <button className="w-full bg-emerald-500 text-white px-2 py-1 rounded-md hover:bg-emerald-600 transition">Add Song</button>
    </form>
  );
}
