const express = require('express');
const axios = require('axios');
const cors = require('cors');
const path = require('path');

const app = express();

// Enable CORS for all origins
app.use(cors());

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Define the API endpoint for time zone requests
app.get('/api/timezone', async (req, res) => {
    const { latitude, longitude } = req.query;

    try {
        const response = await axios.get('https://api.timezonedb.com/v2.1/get-time-zone', {
            params: {
                key: 'RR2FN108SLN2', // Replace with your API key
                format: 'json',
                by: 'position',
                lat: latitude,
                lng: longitude
            }
        });

        res.json(response.data);
    } catch (error) {
        console.error('Error fetching data:', error);
        res.status(500).send('Error fetching data');
    }
});

// Start the server on port 3000
app.listen(3000, () => {
    console.log('Server running on port 3000');
});
