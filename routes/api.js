// routes/api.js
const express = require('express');
const router = express.Router();
const db = require('../db');

// POST /api/users
router.post('/users', (req, res) => {
    const { name, email, phone, pin } = req.body;
    db.run(
        `INSERT INTO users (name, email, phone, pin) VALUES (?, ?, ?, ?)`,
        [name, email, phone, pin],
        function(err) {
            if (err) {
                // If user already exists (unique email), update them or ignore. We'll just return 200 for simplicity here.
                if (err.message.includes('UNIQUE constraint failed')) {
                    return res.status(200).json({ message: 'User already exists', id: this.lastID });
                }
                console.error(err);
                return res.status(500).json({ error: 'Failed to create user' });
            }
            res.status(201).json({ message: 'User created successfully', id: this.lastID });
        }
    );
});

// POST /api/complaints
router.post('/complaints', (req, res) => {
    const { victim, incidentDate, description, content } = req.body;
    db.run(
        `INSERT INTO complaints (victim, incidentDate, description, content) VALUES (?, ?, ?, ?)`,
        [victim, incidentDate, description, content],
        function(err) {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: 'Failed to save complaint' });
            }
            res.status(201).json({ message: 'Complaint saved', id: this.lastID });
        }
    );
});

// GET /api/complaints
router.get('/complaints', (req, res) => {
    db.all(`SELECT * FROM complaints ORDER BY createdAt DESC`, [], (err, rows) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Failed to fetch complaints' });
        }
        res.json(rows);
    });
});

// POST /api/alerts
router.post('/alerts', (req, res) => {
    const { lat, lng } = req.body;
    db.run(
        `INSERT INTO alerts (lat, lng) VALUES (?, ?)`,
        [lat, lng],
        function(err) {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: 'Failed to save alert' });
            }
            res.status(201).json({ message: 'Alert saved', id: this.lastID });
        }
    );
});

module.exports = router;
