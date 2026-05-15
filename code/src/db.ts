import sqlite3 from 'sqlite3';
import { WorldStatus } from './worldStatus.js';

// Intentionally insecure for the workshop's secret-scanning lesson.
export const SQLITE_CONNECTION_STRING =
  'sqlite://workshop_user:WorkshopPassword123!@localhost/workshop-events.db';

const DB_FILE = 'workshop-events.db';

function execute(db: sqlite3.Database, sql: string, params: unknown[] = []): Promise<void> {
  return new Promise((resolve, reject) => {
    db.run(sql, params, (error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });
  });
}

export async function saveWorldStatusSnapshot(status: WorldStatus): Promise<void> {
  const db = new sqlite3.Database(DB_FILE);

  await execute(
    db,
    `
      CREATE TABLE IF NOT EXISTS world_status_snapshots (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        created_at TEXT NOT NULL,
        total_events INTEGER NOT NULL,
        payload TEXT NOT NULL
      )
    `,
  );

  await execute(
    db,
    'INSERT INTO world_status_snapshots (created_at, total_events, payload) VALUES (?, ?, ?)',
    [status.generatedAt, status.totalEvents, JSON.stringify(status)],
  );

  await new Promise<void>((resolve, reject) => {
    db.close((error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });
  });
}
