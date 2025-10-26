import React, { useEffect, useState } from 'react';
import api from './api';
import PlaylistForm from './components/PlaylistForm';
import PlaylistCard from './components/PlaylistCard';
import Toast from './components/Toast';

export default function App() {
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [query, setQuery] = useState('');

  const fetchPlaylists = async () => {
    try {
      setLoading(true);
      const res = await api.get('/playlists');
      setPlaylists(res.data);
    } catch (err) {
      console.error(err);
      showToast('Error loading playlists', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlaylists();
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const addPlaylist = async (data) => {
    try {
      const res = await api.post('/playlists', data);
      setPlaylists((p) => [res.data, ...p]);
      showToast('Playlist created');
    } catch (err) {
      console.error(err);
      showToast('Failed to create playlist', 'error');
    }
  };

  const deletePlaylist = async (id) => {
    try {
      await api.delete(`/playlists/${id}`);
      setPlaylists((p) => p.filter((pl) => pl._id !== id));
      showToast('Playlist deleted');
    } catch (err) {
      console.error(err);
      showToast('Failed to delete playlist', 'error');
    }
  };

  const addSong = async (playlistId, song) => {
    try {
      const res = await api.post(`/playlists/${playlistId}/song`, song);
      setPlaylists((p) => p.map((pl) => (pl._id === playlistId ? res.data : pl)));
      showToast('Song added');
    } catch (err) {
      console.error(err);
      showToast('Failed to add song', 'error');
    }
  };

  const removeSong = async (playlistId, songId) => {
    try {
      const res = await api.delete(`/playlists/${playlistId}/song/${songId}`);
      setPlaylists((p) => p.map((pl) => (pl._id === playlistId ? res.data : pl)));
      showToast('Song removed');
    } catch (err) {
      console.error(err);
      showToast('Failed to remove song', 'error');
    }
  };

  const filtered = playlists.filter((pl) => pl.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="max-w-6xl mx-auto">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-extrabold text-indigo-700">Playlist Manager</h1>
        <div className="w-72">
          <input
            className="w-full rounded-md border px-3 py-2 shadow-sm"
            placeholder="Search playlists..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-semibold mb-3">Create a playlist</h2>
            <PlaylistForm onCreate={addPlaylist} />
            <p className="text-sm text-gray-500 mt-3">Add a title and optional description.</p>
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {loading && <div className="text-gray-500">Loading...</div>}
            {!loading && filtered.length === 0 && (
              <div className="text-gray-500">No playlists yet — create one!</div>
            )}

            {filtered.map((pl) => (
              <PlaylistCard
                key={pl._id}
                playlist={pl}
                onDelete={() => deletePlaylist(pl._id)}
                onAddSong={(song) => addSong(pl._id, song)}
                onRemoveSong={(songId) => removeSong(pl._id, songId)}
              />
            ))}
          </div>
        </div>
      </section>

      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}
