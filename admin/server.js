const express = require('express');
const bodyParser = require('body-parser');
const db = require('./database');
const app = express();
const port = 3000;

app.use(bodyParser.json());
app.use(express.static('admin'));

// Gallery Routes
app.get('/api/gallery', (req, res) => {
    db.all('SELECT * FROM gallery', [], (err, rows) => {
        if (err) throw err;
        res.json(rows);
    });
});

app.post('/api/gallery', (req, res) => {
    const { src, alt, language } = req.body;
    db.run('INSERT INTO gallery (src, alt, language) VALUES (?, ?, ?)', [src, alt, language], function(err) {
        if (err) throw err;
        res.json({ id: this.lastID });
    });
});

app.delete('/api/gallery/:id', (req, res) => {
    db.run('DELETE FROM gallery WHERE id = ?', req.params.id, function(err) {
        if (err) throw err;
        res.json({ changes: this.changes });
    });
});

// Endorsements Routes
app.get('/api/endorsements', (req, res) => {
    db.all('SELECT * FROM endorsements', [], (err, rows) => {
        if (err) throw err;
        res.json(rows);
    });
});

app.post('/api/endorsements', (req, res) => {
    const { name, quote, image, language } = req.body;
    db.run('INSERT INTO endorsements (name, quote, image, language) VALUES (?, ?, ?, ?)', [name, quote, image, language], function(err) {
        if (err) throw err;
        res.json({ id: this.lastID });
    });
});

app.delete('/api/endorsements/:id', (req, res) => {
    db.run('DELETE FROM endorsements WHERE id = ?', req.params.id, function(err) {
        if (err) throw err;
        res.json({ changes: this.changes });
    });
});

// Press Routes
app.get('/api/press', (req, res) => {
    db.all('SELECT * FROM press', [], (err, rows) => {
        if (err) throw err;
        res.json(rows);
    });
});

app.post('/api/press', (req, res) => {
    const { title, source, url, date, image, alt, language } = req.body;
    db.run('INSERT INTO press (title, source, url, date, image, alt, language) VALUES (?, ?, ?, ?, ?, ?, ?)', [title, source, url, date, image, alt, language], function(err) {
        if (err) throw err;
        res.json({ id: this.lastID });
    });
});

app.delete('/api/press/:id', (req, res) => {
    db.run('DELETE FROM press WHERE id = ?', req.params.id, function(err) {
        if (err) throw err;
        res.json({ changes: this.changes });
    });
});

// Manifesto Routes
app.get('/api/manifesto', (req, res) => {
    db.all('SELECT * FROM manifesto', [], (err, rows) => {
        if (err) throw err;
        res.json(rows);
    });
});

app.post('/api/manifesto', (req, res) => {
    const { title, description, imageUrl, pdfUrl, language } = req.body;
    db.run('INSERT INTO manifesto (title, description, imageUrl, pdfUrl, language) VALUES (?, ?, ?, ?, ?)', [title, description, imageUrl, pdfUrl, language], function(err) {
        if (err) throw err;
        res.json({ id: this.lastID });
    });
});

app.delete('/api/manifesto/:id', (req, res) => {
    db.run('DELETE FROM manifesto WHERE id = ?', req.params.id, function(err) {
        if (err) throw err;
        res.json({ changes: this.changes });
    });
});

app.listen(port, () => {
    console.log(`Admin server listening at http://localhost:${port}`);
});
