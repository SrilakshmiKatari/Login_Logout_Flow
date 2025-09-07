const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const DB_PATH = path.join(__dirname, 'users.sqlite');
const db = new sqlite3.Database(DB_PATH);

db.serialize(() => {
  const schema = require('fs').readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  db.exec(schema);
});

module.exports = db;
