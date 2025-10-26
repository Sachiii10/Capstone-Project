const http = require('http');

const data = JSON.stringify({
  title: 'My Test Playlist',
  description: 'A playlist to verify the API is working'
});

const options = {
  hostname: 'localhost',
  port: 5002,
  path: '/api/playlists',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

const req = http.request(options, res => {
  let responseData = '';
  
  res.on('data', chunk => {
    responseData += chunk;
  });

  res.on('end', () => {
    console.log('Response:', responseData);
    console.log('Status:', res.statusCode);
  });
});

req.on('error', error => {
  console.error('Error:', error);
});

req.write(data);
req.end();