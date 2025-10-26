# Playlist Manager — Backend

This is a simple Express + MongoDB backend for the Playlist Manager app.

Quick start (Windows)

1. Ensure MongoDB is running:
   - If using MongoDB Community Server:
     - Check Services app (services.msc)
     - Ensure "MongoDB" service is running
   - Or use MongoDB Atlas (cloud)

2. Setup environment:
   - Copy `.env.example` to `.env` (or create new `.env`)
   - Default configuration:
     ```
     MONGO_URI=mongodb://localhost:27017/playlist-manager
     PORT=5001
     ```

3. Install dependencies:
   ```bash
   # Open terminal in this directory and run:
   npm install
   ```

4. Start the server:
   ```bash
   # Start the server:
   npm start
   
   # Or for development with auto-restart:
   npm install -g nodemon  # Install nodemon globally first
   npm run dev
   ```

Troubleshooting:
- If npm commands fail in PowerShell, try:
  1. Open PowerShell as Administrator
  2. Run: `Set-ExecutionPolicy RemoteSigned`
  3. Try npm commands again
- Or use Command Prompt (cmd.exe) instead

API endpoints

- GET    /api/playlists
- POST   /api/playlists
- PUT    /api/playlists/:id
- DELETE /api/playlists/:id
- POST   /api/playlists/:id/song
- DELETE /api/playlists/:id/song/:songId

The server will run on port `5000` by default.
