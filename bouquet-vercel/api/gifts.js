"use strict";
/* POST /api/gifts — حفظ باقة جديدة وإرجاع معرّفها القصير */
const { query } = require("../lib/db");
const G = require("../lib/gift");

const MAX_BODY = 24 * 1024;            /* 24 كيلوبايت تكفي أكبر باقة بكثير */

function readBody(req) {
  return new Promise((resolve, reject) => {
    if (req.body !== undefined && req.body !== null) {     /* Vercel يحلّل JSON تلقائيًا */
      resolve(typeof req.body === "string" ? safeParse(req.body) : req.body);
      return;
    }
    let size = 0, aborted = false;
    const chunks = [];
    req.on("data", (c) => {
      if (aborted) return;
      size += c.length;
      if (size > MAX_BODY) {            /* نردّ بخطأ واضح بدل قطع الاتصال */
        aborted = true;
        reject(Object.assign(new Error("حجم الباقة أكبر من المسموح"), { status: 413 }));
        return;
      }
      chunks.push(c);
    });
    req.on("end", () => { if (!aborted) resolve(safeParse(Buffer.concat(chunks).toString("utf8"))); });
    req.on("error", reject);
  });
}
function safeParse(s) {
  try { return JSON.parse(s); } catch (e) { throw Object.assign(new Error("JSON غير صالح"), { status: 400 }); }
}

module.exports = async function handler(req, res) {
  if (req.method === "OPTIONS") { res.statusCode = 204; res.end(); return; }
  if (req.method !== "POST") {
    G.send(res, 405, { error: "method_not_allowed", message: "الطريقة غير مدعومة" }, { Allow: "POST" });
    return;
  }

  let payload;
  try {
    const body = await readBody(req);
    payload = G.sanitize(body && body.gift ? body.gift : body);
  } catch (e) {
    const st = e.status || 400;
    G.send(res, st, { error: st === 413 ? "too_large" : "invalid_payload", message: e.message || "بيانات غير صالحة" });
    try { req.resume(); } catch (x) { }
    return;
  }

  const ip = G.ipHash(req);
  const perHour = Math.max(1, parseInt(process.env.GIFT_RATE_LIMIT || "40", 10) || 40);
  if (G.burstLimited(ip, 8, 60 * 1000)) {                  /* ٨ في الدقيقة لكل مصدر */
    G.send(res, 429, { error: "rate_limited", message: "طلبات كثيرة جدًا — انتظر دقيقة ثم أعد المحاولة" }, { "Retry-After": "60" });
    return;
  }

  try {
    const { rows: cnt } = await query(
      "SELECT count(*)::int AS n FROM gifts WHERE ip_hash = $1 AND created_at > now() - interval '1 hour'",
      [ip]
    );
    if (cnt[0] && cnt[0].n >= perHour) {
      G.send(res, 429, { error: "rate_limited", message: "تجاوزت عدد الهدايا المسموح في الساعة — جرّب لاحقًا" }, { "Retry-After": "900" });
      return;
    }

    for (let attempt = 0; attempt < 5; attempt++) {
      const id = G.newId();
      try {
        await query(
          `INSERT INTO gifts
             (id, data, flowers, tweaks, shape, wrap, wrap_color, ribbon_color, decor,
              card_design, card_color, message, sender, recipient, ip_hash)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)`,
          [id, JSON.stringify(payload), JSON.stringify(payload.g), JSON.stringify(payload.t),
           payload.s, payload.w, payload.wc, payload.rc, payload.d,
           payload.c[1], payload.c[0], payload.m, payload.f, payload.to, ip]
        );
        G.send(res, 201, { id: id, path: "/g/" + id }, { "Cache-Control": "no-store" });
        return;
      } catch (e) {
        if (e && e.code === "23505") continue;              /* تصادم نادر في المعرّف */
        throw e;
      }
    }
    G.send(res, 500, { error: "id_collision", message: "تعذّر توليد معرّف فريد — أعد المحاولة" });
  } catch (e) {
    const noDb = e && (e.code === "NO_DB_URL");
    if (process.env.NODE_ENV !== "production") console.error("gift create failed:", e && e.message);
    G.send(res, noDb ? 503 : 500, {
      error: noDb ? "db_unconfigured" : "db_error",
      message: "تعذّر حفظ الهدية الآن — تحقّق من الاتصال ثم أعد المحاولة"
    }, { "Cache-Control": "no-store" });
  }
};
