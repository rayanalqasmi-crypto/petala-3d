"use strict";
const crypto = require("crypto");

/* ===== المعرّف القصير ===== */
/* أبجدية Base58 بلا 0/O/I/l حتى لا يُخطئ أحد في قراءة الرابط */
const ALPHABET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
const ID_LEN = 8;                                  /* ‎58^8 ≈ 1.3×10^14 احتمال */

function newId() {
  const bytes = crypto.randomBytes(ID_LEN * 2);
  let out = "";
  for (let i = 0; out.length < ID_LEN && i < bytes.length; i++) {
    const v = bytes[i];
    if (v >= 256 - (256 % ALPHABET.length)) continue;   /* إزالة الانحياز */
    out += ALPHABET[v % ALPHABET.length];
  }
  return out.length === ID_LEN ? out : newId();
}

const ID_RE = new RegExp("^[" + ALPHABET + "]{6,16}$");
function validId(id) { return typeof id === "string" && ID_RE.test(id); }

/* ===== التحقّق من المدخلات ===== */
const MAX_GROUPS = 16;
const MAX_FLOWERS = 48;
const MAX_TWEAKS = 64;
const LIMITS = { msg: 200, name: 28, cname: 24 };

function clampInt(v, lo, hi, dflt) {
  const n = Math.round(Number(v));
  if (!Number.isFinite(n)) return dflt;
  return Math.max(lo, Math.min(hi, n));
}
function clampNum(v, lo, hi, dflt) {
  const n = Number(v);
  if (!Number.isFinite(n)) return dflt;
  return Math.max(lo, Math.min(hi, Math.round(n * 100) / 100));
}
function str(v, max) {
  if (typeof v !== "string") return "";
  /* إزالة محارف التحكّم مع إبقاء العربية والمسافات والأسطر */
  return v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
}

/* يُعيد نسخة نظيفة من الحمولة، أو يرمي خطأ مفهومًا */
function sanitize(raw) {
  if (!raw || typeof raw !== "object") throw bad("حمولة غير صالحة");
  const g = Array.isArray(raw.g) ? raw.g : null;
  if (!g || !g.length) throw bad("لا توجد ورود في الباقة");

  const groups = [];
  let total = 0;
  for (let i = 0; i < g.length && groups.length < MAX_GROUPS; i++) {
    const a = g[i];
    if (!Array.isArray(a) || a.length < 3) continue;
    const type = clampInt(a[0], 0, 31, 0);
    const hex = String(a[1] || "").replace(/[^0-9a-fA-F]/g, "").slice(0, 6);
    if (hex.length !== 6) continue;
    const count = clampInt(a[2], 1, MAX_FLOWERS, 1);
    if (total + count > MAX_FLOWERS) continue;
    total += count;
    groups.push([type, hex.toLowerCase(), count, str(a[3], LIMITS.cname)]);
  }
  if (!groups.length) throw bad("لا توجد ورود صالحة في الباقة");

  const tweaks = {};
  if (raw.t && typeof raw.t === "object" && !Array.isArray(raw.t)) {
    const keys = Object.keys(raw.t).slice(0, MAX_TWEAKS);
    for (const k of keys) {
      if (!/^\d{1,3}$/.test(k)) continue;
      const t = raw.t[k];
      if (!t || typeof t !== "object") continue;
      const o = {};
      if ("h" in t) o.h = clampNum(t.h, -3, 3, 0);
      if ("s" in t) o.s = clampNum(t.s, 0.3, 3, 1);
      if ("r" in t) o.r = clampNum(t.r, -3, 3, 0);
      if ("az" in t) o.az = clampNum(t.az, -7, 7, 0);
      if (Object.keys(o).length) tweaks[k] = o;
    }
  }

  const c = Array.isArray(raw.c) ? raw.c : [0, 0];
  return {
    v: 1,
    g: groups,
    w: clampInt(raw.w, 0, 15, 0),
    wc: clampInt(raw.wc, 0, 31, 0),
    rc: clampInt(raw.rc, 0, 31, 0),
    s: clampInt(raw.s, 0, 15, 0),
    d: clampInt(raw.d, 0, 7, 7),
    c: [clampInt(c[0], 0, 15, 0), clampInt(c[1], 0, 15, 0)],
    t: tweaks,
    m: str(raw.m, LIMITS.msg),
    to: str(raw.to, LIMITS.name),
    f: str(raw.f, LIMITS.name)
  };
}

function bad(msg) {
  const e = new Error(msg);
  e.status = 400;
  return e;
}

/* ===== أدوات الطلب ===== */
function clientIp(req) {
  const h = req.headers || {};
  const fwd = h["x-forwarded-for"] || h["x-real-ip"] || "";
  return String(fwd).split(",")[0].trim() || "0.0.0.0";
}
function ipHash(req) {
  const salt = process.env.GIFT_IP_SALT || "petala-default-salt";
  return crypto.createHash("sha256").update(salt + "|" + clientIp(req)).digest("hex").slice(0, 32);
}

/* حدّ بسيط داخل العملية الواحدة، فوق الحدّ المحفوظ في قاعدة البيانات */
const hits = new Map();
function burstLimited(key, max, windowMs) {
  const now = Date.now();
  const list = (hits.get(key) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(key, list);
  if (hits.size > 500) hits.clear();
  return list.length > max;
}

function send(res, status, obj, extraHeaders) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (extraHeaders) for (const k in extraHeaders) res.setHeader(k, extraHeaders[k]);
  res.end(JSON.stringify(obj));
}

module.exports = {
  newId, validId, sanitize, ipHash, burstLimited, send,
  MAX_FLOWERS, ALPHABET
};
