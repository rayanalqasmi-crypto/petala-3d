"use strict";
/* اتصال واحد مُعاد الاستخدام بين استدعاءات الدالة (Vercel يُبقي العملية حيّة بين الطلبات). */
const { Pool } = require("pg");

let pool = null;

function getPool() {
  if (pool) return pool;
  const url = process.env.DATABASE_URL;
  if (!url) {
    const e = new Error("DATABASE_URL غير مضبوط");
    e.code = "NO_DB_URL";
    throw e;
  }
  const noSsl = /sslmode=disable/.test(url) || /localhost|127\.0\.0\.1/.test(url);
  pool = new Pool({
    connectionString: url,
    ssl: noSsl ? false : { rejectUnauthorized: true },
    max: 3,                       /* الدوال بلا حالة: اتصالات قليلة تكفي */
    idleTimeoutMillis: 10000,
    connectionTimeoutMillis: 8000,
    statement_timeout: 8000
  });
  pool.on("error", () => { });    /* لا تُسقط العملية بسبب اتصال خامل انقطع */
  return pool;
}

async function query(text, params) {
  return getPool().query(text, params);
}

module.exports = { getPool, query };
