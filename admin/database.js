const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');

const dbFile = './admin/admin.db';
const schemaFile = './schema.sql';

const db = new sqlite3.Database(dbFile, (err) => {
    if (err) {
        console.error(err.message);
    }
    console.log('Connected to the admin database.');
});

fs.readFile(schemaFile, 'utf8', (err, data) => {
    if (err) {
        console.error(err.message);
    }
    db.exec(data, (err) => {
        if (err) {
            console.error(err.message);
        }
        console.log('Database schema initialized.');
    });
});

module.exports = db;
