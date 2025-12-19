const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /api/equipment - Get all equipment
router.get('/', (req, res) => {
    const sql = 'SELECT * FROM equipment ORDER BY created_at DESC';
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// POST /api/equipment - Add new equipment
router.post('/', (req, res) => {
    const { name, type, status, last_cleaned_date } = req.body;

    // Basic validation
    if (!name || !type || !status || !last_cleaned_date) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const sql = `INSERT INTO equipment (name, type, status, last_cleaned_date) VALUES (?, ?, ?, ?)`;
    const params = [name, type, status, last_cleaned_date];

    db.run(sql, params, function (err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.status(201).json({
            id: this.lastID,
            name,
            type,
            status,
            last_cleaned_date
        });
    });
});

// PUT /api/equipment/:id - Update equipment
router.put('/:id', (req, res) => {
    const { name, type, status, last_cleaned_date } = req.body;
    const { id } = req.params;

    if (!name || !type || !status || !last_cleaned_date) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const sql = `UPDATE equipment SET name = ?, type = ?, status = ?, last_cleaned_date = ? WHERE id = ?`;
    const params = [name, type, status, last_cleaned_date, id];

    db.run(sql, params, function (err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Equipment not found' });
        }
        res.json({
            id: Number(id),
            name,
            type,
            status,
            last_cleaned_date
        });
    });
});

// DELETE /api/equipment/:id - Delete equipment
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM equipment WHERE id = ?';

    db.run(sql, id, function (err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Equipment not found' });
        }
        res.json({ message: 'Equipment deleted', id: Number(id) });
    });
});

module.exports = router;
