import Database from "better-sqlite3";
import { fileURLToPath } from 'node:url';
import { dirname, join } from "node:path";


const __dirname = dirname(fileURLToPath(import.meta.url));
const dbPath = join(__dirname, 'todos.db');
const db = new Database(dbPath);

db.exec(`
    CREATE TABLE IF NOT EXISTS todos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        done INTEGER NOT NULL DEFAULT 0
        )
    `);

db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE
        )
    `);

export default db;