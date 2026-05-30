const express = require('express');
const app = express();

const backendUrl = "http://13.232.102.140:5000";

app.get('/', (req, res) => {
    res.send(`
    <h1>Frontend Server Running</h1>
    <h2>Backend API:</h2>
    <a href="${backendUrl}">
        ${backendUrl}
    </a>
    `);
});

app.listen(3000, '0.0.0.0', () => {
    console.log('Frontend running on port 3000');
});
