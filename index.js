const express = require('express');
const axios = require('axios');
const app = express();

// הנתיב שהמורה ביקשה
app.get('/services', async (req, res) => {
    try {
        const response = await axios.get('https://api.render.com/v1/services', {
            headers: {
                // המפתח יילקח ממשתני הסביבה ב-Render
                'Authorization': `Bearer ${process.env.RENDER_API_KEY}`
            }
        });
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch services from Render API" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Node server running on port ${PORT}`));