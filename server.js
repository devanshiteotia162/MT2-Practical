const express = require('express');
const fs = require('fs');

const app = express();

// Welcome Page
app.get('/', (req, res) => {
    fs.readFile('welcome.html', 'utf8', (err, data) => {
        if (err) {
            res.send('Error loading page');
        } else {
            res.send(data);
        }
    });
});

// Services Page
app.get('/services', (req, res) => {
    fs.readFile('services.html', 'utf8', (err, data) => {
        if (err) {
            res.send('Error loading page');
        } else {
            res.send(data);
        }
    });
});

// Gallery Page
app.get('/gallery', (req, res) => {
    fs.readFile('gallery.html', 'utf8', (err, data) => {
        if (err) {
            res.send('Error loading page');
        } else {
            res.send(data);
        }
    });
});

// Start Server
app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});