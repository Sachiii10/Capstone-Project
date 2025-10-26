import React, { useState } from 'react';
import SongForm from './SongForm';

function randomColorFromId(id) {
  // deterministic pseudo-random color from id string
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = id.charCodeAt(i) + ((hash << 5) - hash);
  const hue = Math.abs(hash) % 360;
  return `linear-gradient(135deg,hsl(${hue} 80% 75%), hsl(${(hue + 30) % 360} 70% 65%))`;
}

export default function PlaylistCard({ playlist, onDelete, onAddSong, onRemoveSong }) {
  const [showAdd, setShowAdd] = useState(false);
  const [expanded, setExpanded] = useState(true);

  return (
    <div
      className="bg-white rounded-xl shadow-md overflow-hidden transform hover:scale-[1.01] transition duration-200"
      style={{ border: '1px solid rgba(0,0,0,0.04)' }}
    >
      <div className="p-4" style={{ background: randomColorFromId(playlist._id), color: '#111827' }}>
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-bold">{playlist.title}</h3>
            <p className="text-sm opacity-90">{playlist.description}</p>
          </div>
          <div className="text-right">
            <button
              onClick={() => setExpanded((s) => !s)}
              className="text-sm px-2 py-1 bg-white bg-opacity-70 rounded-md"
            >
              {expanded ? 'Hide' : 'Show'}
            </button>
            <button
              onClick={onDelete}
              className="ml-2 text-sm px-2 py-1 bg-red-600 text-white rounded-md hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      {expanded && (
        <div className="p-4">
          <div className="space-y-3">
            <div>
              <h4 className="font-semibold">Songs</h4>
              {playlist.songs.length === 0 && <p className="text-sm text-gray-500">No songs yet</p>}
              <ul className="mt-2 space-y-2">
                {playlist.songs.map((s) => (
                  <li key={s._id} className="flex items-center justify-between bg-gray-50 rounded-md p-2">
                    <div>
                      <div className="font-medium">{s.title}</div>
                      <div className="text-sm text-gray-600">{s.artist}</div>
                      {s.url && (
                        <a className="text-xs text-indigo-600" href={s.url} target="_blank" rel="noreferrer">
                          link
                        </a>
                      )}
                    </div>
                    <div>
                      <button
                        onClick={() => onRemoveSong(s._id)}
                        className="text-sm text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              {showAdd ? (
                <div>
                  <SongForm onAdd={(song) => { onAddSong(song); setShowAdd(false); }} />
                  <button onClick={() => setShowAdd(false)} className="mt-2 text-sm text-gray-600">Cancel</button>
                </div>
              ) : (
                <button onClick={() => setShowAdd(true)} className="w-full bg-indigo-500 text-white py-2 rounded-md hover:bg-indigo-600">Add song</button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
