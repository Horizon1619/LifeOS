import { Capacitor } from '@capacitor/core';
import {
  CapacitorSQLite,
  SQLiteConnection
} from '@capacitor-community/sqlite';

const DB_NAME = 'lifeos';
const DB_VERSION = 1;

const KEYS = {
  expenses: 'hostel_khata_expenses_v1',
  targets: 'dcdt_targets_v10',
  foodLogs: 'dcdt_logs_v9'
};

const DAY = () => new Date().toISOString().slice(0, 10);

let db = null;
let sqliteReady = false;

function readJSON(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch (error) {
    console.error(`LifeOS: Could not read ${key}`, error);
    return fallback;
  }
}

function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function normaliseDate(value) {
  if (!value) return DAY();

  const text = String(value);

  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;

  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime())
    ? DAY()
    : parsed.toISOString().slice(0, 10);
}

function expenseDate(expense) {
  return normaliseDate(
    expense.date ??
    expense.entryDate ??
    expense.entry_date ??
    expense.timestamp ??
    expense.createdAt
  );
}

function foodId(food, date, index) {
  return String(food.id ?? `${date}_${index}`);
}

async function initialiseDatabase() {
  const sqlite = new SQLiteConnection(CapacitorSQLite);

  const consistency = await sqlite.checkConnectionsConsistency();
  const isConn = (await sqlite.isConnection(DB_NAME, false)).result;

  if (consistency.result && isConn) {
    db = await sqlite.retrieveConnection(DB_NAME, false);
  } else {
    db = await sqlite.createConnection(
      DB_NAME,
      false,
      'no-encryption',
      DB_VERSION,
      false
    );
  }

  const isOpen = (await db.isDBOpen()).result;
  if (!isOpen) {
    await db.open();
  }

  await db.execute(`
    CREATE TABLE IF NOT EXISTS expenses (
      id TEXT PRIMARY KEY NOT NULL,
      entry_date TEXT NOT NULL,
      payload TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS food_logs (
      id TEXT PRIMARY KEY NOT NULL,
      entry_date TEXT NOT NULL,
      payload TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS app_settings (
      key TEXT PRIMARY KEY NOT NULL,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS app_meta (
      key TEXT PRIMARY KEY NOT NULL,
      value TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_expenses_date
      ON expenses(entry_date);

    CREATE INDEX IF NOT EXISTS idx_food_logs_date
      ON food_logs(entry_date);
  `);

  sqliteReady = true;
}

async function runTransaction(callback) {
  await db.execute('BEGIN TRANSACTION', false);

  try {
    await callback();
    await db.execute('COMMIT', false);
  } catch (error) {
    try {
      await db.execute('ROLLBACK', false);
    } catch (_) {}
    throw error;
  }
}

async function migrateLegacyData() {
  const marker = await db.query(
    "SELECT value FROM app_meta WHERE key = 'legacy_migration_v1'"
  );

  if (marker.values?.length) return;

  const expenses = readJSON(KEYS.expenses, []);
  const targets = readJSON(KEYS.targets, {});
  const foodLogs = readJSON(KEYS.foodLogs, {});

  await runTransaction(async () => {
    if (Array.isArray(expenses)) {
      for (let i = 0; i < expenses.length; i++) {
        const item = expenses[i];
        if (!item || typeof item !== 'object') continue;

        const id = String(item.id ?? `legacy_expense_${i}`);

        await db.run(
          `INSERT OR REPLACE INTO expenses
           (id, entry_date, payload) VALUES (?, ?, ?)`,
          [id, expenseDate(item), JSON.stringify(item)],
          false
        );
      }
    }

    if (targets && typeof targets === 'object') {
      await db.run(
        'INSERT OR REPLACE INTO app_settings (key, value) VALUES (?, ?)',
        ['calorie_targets', JSON.stringify(targets)],
        false
      );
    }

    if (foodLogs && typeof foodLogs === 'object') {
      for (const [rawDate, foods] of Object.entries(foodLogs)) {
        if (!Array.isArray(foods)) continue;

        const date = normaliseDate(rawDate);

        for (let i = 0; i < foods.length; i++) {
          const food = foods[i];
          if (!food || typeof food !== 'object') continue;

          await db.run(
            `INSERT OR REPLACE INTO food_logs
             (id, entry_date, payload) VALUES (?, ?, ?)`,
            [
              foodId(food, date, i),
              date,
              JSON.stringify(food)
            ],
            false
          );
        }
      }
    }

    await db.run(
      'INSERT INTO app_meta (key, value) VALUES (?, ?)',
      ['legacy_migration_v1', 'completed'],
      false
    );
  });
}

async function removeOldRecords() {
  await db.execute(`
    DELETE FROM expenses
    WHERE entry_date < date('now', 'localtime', '-365 days');

    DELETE FROM food_logs
    WHERE entry_date < date('now', 'localtime', '-365 days');
  `);
}

async function loadExpenses() {
  if (!sqliteReady) return readJSON(KEYS.expenses, []);

  const result = await db.query(
    'SELECT payload FROM expenses ORDER BY entry_date DESC'
  );

  return (result.values ?? []).map(row => JSON.parse(row.payload));
}

async function saveExpenses(expenses) {
  if (!Array.isArray(expenses)) {
    throw new Error('Expenses must be an array.');
  }

  if (!sqliteReady) {
    writeJSON(KEYS.expenses, expenses);
    return;
  }

  await runTransaction(async () => {
    await db.execute('DELETE FROM expenses', false);

    for (let i = 0; i < expenses.length; i++) {
      const item = expenses[i];
      if (!item || typeof item !== 'object') continue;

      await db.run(
        `INSERT OR REPLACE INTO expenses
         (id, entry_date, payload) VALUES (?, ?, ?)`,
        [
          String(item.id ?? `expense_${i}`),
          expenseDate(item),
          JSON.stringify(item)
        ],
        false
      );
    }
  });

  writeJSON(KEYS.expenses, expenses);
}

async function loadFoodLogs() {
  if (!sqliteReady) return readJSON(KEYS.foodLogs, {});

  const result = await db.query(
    'SELECT id, entry_date, payload FROM food_logs ORDER BY entry_date DESC'
  );

  const logs = {};

  for (const row of result.values ?? []) {
    if (!logs[row.entry_date]) logs[row.entry_date] = [];
    logs[row.entry_date].push(JSON.parse(row.payload));
  }

  return logs;
}

async function saveFoodLogs(logs) {
  if (!logs || typeof logs !== 'object' || Array.isArray(logs)) {
    throw new Error('Food logs must be an object keyed by date.');
  }

  if (!sqliteReady) {
    writeJSON(KEYS.foodLogs, logs);
    return;
  }

  await runTransaction(async () => {
    await db.execute('DELETE FROM food_logs', false);

    for (const [rawDate, foods] of Object.entries(logs)) {
      if (!Array.isArray(foods)) continue;

      const date = normaliseDate(rawDate);

      for (let i = 0; i < foods.length; i++) {
        const food = foods[i];
        if (!food || typeof food !== 'object') continue;

        await db.run(
          `INSERT OR REPLACE INTO food_logs
           (id, entry_date, payload) VALUES (?, ?, ?)`,
          [
            foodId(food, date, i),
            date,
            JSON.stringify(food)
          ],
          false
        );
      }
    }
  });

  writeJSON(KEYS.foodLogs, logs);
}

async function loadTargets() {
  if (!sqliteReady) return readJSON(KEYS.targets, {});

  const result = await db.query(
    "SELECT value FROM app_settings WHERE key = 'calorie_targets'"
  );

  return result.values?.length
    ? JSON.parse(result.values[0].value)
    : readJSON(KEYS.targets, {});
}

async function saveTargets(targets) {
  if (!sqliteReady) {
    writeJSON(KEYS.targets, targets);
    return;
  }

  await db.run(
    'INSERT OR REPLACE INTO app_settings (key, value) VALUES (?, ?)',
    ['calorie_targets', JSON.stringify(targets)]
  );

  writeJSON(KEYS.targets, targets);
}

async function initialise() {
  try {
    if (!Capacitor.isNativePlatform()) {
      console.info('LifeOS: Browser mode — using localStorage fallback.');
      return;
    }

    await initialiseDatabase();
    await migrateLegacyData();
    await removeOldRecords();

    writeJSON(KEYS.expenses, await loadExpenses());
    writeJSON(KEYS.foodLogs, await loadFoodLogs());
    writeJSON(KEYS.targets, await loadTargets());

    console.info('LifeOS: SQLite database ready.');
  } catch (error) {
    sqliteReady = false;
    console.error('LifeOS database initialisation failed:', error);
    throw error;
  }
}

const ready = initialise();

const api = {
  ready,
  get isSQLite() {
    return sqliteReady;
  },
  loadExpenses,
  saveExpenses,
  loadFoodLogs,
  saveFoodLogs,
  loadTargets,
  saveTargets
};

window.LifeOSDB = api;

ready.then(() => {
  window.__resolveLifeOSDb?.(api);
}).catch(error => {
  window.__rejectLifeOSDb?.(error);
});