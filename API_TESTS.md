# API Test Examples

Use these commands to test the API endpoints after starting the backend server.
Replace localhost:5000 with your API URL if different.

## Create a playlist

```bash
curl -X POST http://localhost:5000/api/playlists \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My First Playlist",
    "description": "Some awesome songs"
  }'
```

## Add a song (replace :id with playlist ID from create response)

```bash
curl -X POST http://localhost:5000/api/playlists/:id/song \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Bohemian Rhapsody",
    "artist": "Queen",
    "url": "https://example.com/song"
  }'
```

## Get all playlists

```bash
curl http://localhost:5000/api/playlists
```

## Delete a playlist (replace :id)

```bash
curl -X DELETE http://localhost:5000/api/playlists/:id
```

## Remove a song (replace :id and :songId)

```bash
curl -X DELETE http://localhost:5000/api/playlists/:id/song/:songId
```

## Update a playlist (replace :id)

```bash
curl -X PUT http://localhost:5000/api/playlists/:id \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Playlist Name",
    "description": "New description"
  }'
```

# Test Sequence

1. Create a playlist (copy the returned _id)
2. Add a song to it (use the _id from step 1)
3. Get all playlists to see your changes
4. Try updating the playlist title
5. Remove the song (use playlist _id and song _id from responses)
6. Finally, delete the playlist