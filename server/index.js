import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { randomUUID } from 'crypto';
import { parse } from 'csv-parse/sync';
import sqlite3 from 'sqlite3';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const dataDir = path.join(projectRoot, 'data');
const dbPath = path.join(dataDir, 'app.db');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const db = new sqlite3.Database(dbPath);

const run = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.run(sql, params, function onRun(err) {
      if (err) return reject(err);
      resolve(this);
    });
  });

const all = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });

const get = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) return reject(err);
      resolve(row);
    });
  });

const toSQLiteType = (jsonType) => {
  if (jsonType === 'number') return 'REAL';
  if (jsonType === 'boolean') return 'INTEGER';
  return 'TEXT';
};

const normalizeValue = (value, type) => {
  if (value == null) return null;
  const trimmed = String(value).trim();
  if (trimmed === '') return null;

  if (type === 'number') {
    const n = Number(trimmed);
    return Number.isNaN(n) ? null : n;
  }

  if (type === 'boolean') {
    return trimmed.toLowerCase() === 'true' ? 1 : 0;
  }

  return trimmed;
};

const createTableFromEntity = async (entityName) => {
  const schemaPath = path.join(projectRoot, 'entities', entityName);
  const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf-8'));

  const columns = ['id TEXT PRIMARY KEY'];
  const properties = schema.properties || {};

  for (const [field, config] of Object.entries(properties)) {
    const colType = toSQLiteType(config.type);
    columns.push(`${field} ${colType}`);
  }

  columns.push('created_date TEXT');
  columns.push('updated_date TEXT');

  const sql = `CREATE TABLE IF NOT EXISTS ${entityName} (${columns.join(', ')})`;
  await run(sql);
};

const seedFromCsv = async (entityName, csvFilename) => {
  const csvPath = path.join(projectRoot, csvFilename);
  if (!fs.existsSync(csvPath)) {
    return;
  }

  const content = fs.readFileSync(csvPath, 'utf-8');
  const rows = parse(content, { columns: true, skip_empty_lines: true, trim: true });

  if (!rows.length) return;

  const schemaPath = path.join(projectRoot, 'entities', entityName);
  const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf-8'));
  const properties = schema.properties || {};

  const tableCount = await get(`SELECT COUNT(*) as count FROM ${entityName}`);
  if (tableCount?.count > 0) {
    return;
  }

  for (const row of rows) {
    const rowId = row.id || randomUUID();
    const createdDate = row.created_date || new Date().toISOString();
    const updatedDate = row.updated_date || createdDate;

    const fields = ['id'];
    const placeholders = ['?'];
    const values = [rowId];

    for (const [field, cfg] of Object.entries(properties)) {
      if (Object.prototype.hasOwnProperty.call(row, field)) {
        fields.push(field);
        placeholders.push('?');
        values.push(normalizeValue(row[field], cfg.type));
      }
    }

    fields.push('created_date', 'updated_date');
    placeholders.push('?', '?');
    values.push(createdDate, updatedDate);

    const insertSql = `INSERT OR REPLACE INTO ${entityName} (${fields.join(', ')}) VALUES (${placeholders.join(', ')})`;
    await run(insertSql, values);
  }
};

const initDatabase = async () => {
  const allEntityFiles = fs.readdirSync(path.join(projectRoot, 'entities'));
  for (const entityName of allEntityFiles) {
    await createTableFromEntity(entityName);
  }

  await seedFromCsv('ContactPerson', 'ContactPerson_export.csv');
  await seedFromCsv('Opportunity', 'Opportunity_export.csv');
  await seedFromCsv('Reward', 'Reward_export.csv');
};

const mapBooleanFields = (rows, fields) =>
  rows.map((row) => {
    const next = { ...row };
    for (const field of fields) {
      if (next[field] == null) continue;
      next[field] = Boolean(next[field]);
    }
    return next;
  });

const app = express();
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/contact-persons', async (_req, res) => {
  const rows = await all('SELECT * FROM ContactPerson ORDER BY name ASC');
  res.json(rows);
});

app.get('/api/opportunities', async (_req, res) => {
  const rows = await all('SELECT * FROM Opportunity ORDER BY created_date DESC');
  res.json(mapBooleanFields(rows, ['is_featured']));
});

app.get('/api/rewards', async (_req, res) => {
  const rows = await all('SELECT * FROM Reward ORDER BY points_cost ASC');
  res.json(mapBooleanFields(rows, ['is_available']));
});

app.get('/api/ir-partners', async (_req, res) => {
  const rows = await all('SELECT * FROM IRPartner ORDER BY total_points DESC');
  res.json(rows);
});

app.get('/api/point-transactions', async (req, res) => {
  const { ir_partner_id: irPartnerId } = req.query;

  if (irPartnerId) {
    const rows = await all(
      'SELECT * FROM PointTransaction WHERE ir_partner_id = ? ORDER BY created_date DESC',
      [irPartnerId]
    );
    res.json(rows);
    return;
  }

  const rows = await all('SELECT * FROM PointTransaction ORDER BY created_date DESC');
  res.json(rows);
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: 'Internal server error' });
});

const start = async () => {
  await initDatabase();

  const port = 3001;
  app.listen(port, () => {
    console.log(`API server running on http://localhost:${port}`);
    console.log(`SQLite database at ${dbPath}`);
  });
};

start().catch((err) => {
  console.error('Failed to start API server', err);
  process.exit(1);
});
