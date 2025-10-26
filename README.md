# Playlist Manager (MERN) - Beginner Project

This repository contains a simple, beginner-friendly MERN stack app: "Playlist Manager" that lets you create and manage music playlists.

## Features

- Create playlists with title and description
- Add/remove songs from playlists
- Search playlists by name
- Beautiful responsive UI with Tailwind CSS
- No authentication required - perfect for learning

## Prerequisites

1. Node.js (14+ recommended)
   - Download from: https://nodejs.org/
   - Verify with: `node --version`

2. MongoDB
   - Option A: Install MongoDB Community locally
     - Download: https://www.mongodb.com/try/download/community
     - Start the service
   - Option B: Use MongoDB Atlas (free cloud database)
     - Sign up at https://www.mongodb.com/cloud/atlas
     - Create a cluster and get connection string

## Setup Instructions

### 1. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Configure environment
# Copy .env.example to .env and edit if needed:
MONGO_URI=mongodb://localhost:27017/playlist-manager
PORT=5000

# Start the server
npm start
```

The API will run on http://localhost:5001

### 2. Frontend Setup

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at http://localhost:5173

### Windows-Specific Setup Tips

1. Use Command Prompt (cmd.exe) instead of PowerShell if npm commands fail:
   ```cmd
   cd backend
   npm install
   npm start
   ```

2. Check MongoDB service:
   - Open Services (services.msc)
   - Find "MongoDB"
   - Ensure it's "Running"
   - If not, right-click → Start

3. If ports are in use:
   - Backend uses port 5001 by default
   - Frontend uses port 5173
   - Edit .env files to change ports if needed

## Troubleshooting

If npm commands fail in PowerShell:
1. Open PowerShell as Administrator
2. Run: `Set-ExecutionPolicy RemoteSigned`
3. Try npm commands again
- Or use Command Prompt (cmd.exe) instead

## API Endpoints

- GET    /api/playlists          → List all playlists
- POST   /api/playlists          → Create playlist
- PUT    /api/playlists/:id      → Update playlist
- DELETE /api/playlists/:id      → Delete playlist
- POST   /api/playlists/:id/song → Add song
- DELETE /api/playlists/:id/song/:songId → Remove song

Vite dev server will start (default http://localhost:5173). The frontend uses the API at `http://localhost:5000/api` by default.

End-to-end

- Create playlists via the form, add songs, and delete items. No authentication required.

Notes

- Tailwind is included via CDN in `frontend/index.html` for simplicity. For production you may want to set up Tailwind properly.
- The backend connects to MongoDB using `MONGO_URI` environment variable.

Enjoy!"