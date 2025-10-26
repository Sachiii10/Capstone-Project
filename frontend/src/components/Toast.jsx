import React from 'react';

export default function Toast({ message, type = 'success' }) {
  const bg = type === 'success' ? 'bg-emerald-500' : 'bg-red-500';
  return (
    <div className={`fixed bottom-6 right-6 px-4 py-3 text-white rounded-md shadow-lg ${bg}`}>
      {message}
    </div>
  );
}
