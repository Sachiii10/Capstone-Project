require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const playlistsRouter = require('./routes/playlists');

const app = express();
const PORT = process.env.PORT || 5003;
const MONGO_URI = process.env.MONGO_URI;

app.use(cors());
app.use(express.json());

app.use(cors());
app.use(express.json());

// Use routes
app.use('/api/playlists', playlistsRouter);

// Health check route
app.get('/', (req, res) => {
    res.json({ message: 'Playlist Manager API is running' });
});

// Connect to MongoDB and start server
mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB Atlas');
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error('Failed to connect to MongoDB:', err);
        process.exit(1);
    });
