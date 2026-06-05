import Database from 'better-sqlite3';
import path from 'path';

// This creates the database file in a 'data' folder
const db = new Database(path.join(process.cwd(), 'data', 'jace.db'));

// Initialize tables if they don't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS trades (
    id TEXT PRIMARY KEY,
    user_id TEXT,
    amount REAL,
    status TEXT
  )
`);

export default db;