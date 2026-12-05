"use strict";
/* GET /api/gifts/:id — استرجاع باقة محفوظة */
const { query } = require("../../lib/db");
const G = require("../../lib/gift");

module.exports = async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    G.send(res, 405, { error: "method_not_allowed", message: "الطريقة غير مدعومة" }, { Allow: "GET" });
    return;
  }
  let id = (req.query && req.query.id) || "";
  if (Array.isArray(id)) id = id[0];
  if (!G.validId(id)) {
    G.send(res, 404, { error: "not_found", message: "رابط الهدية غير صحيح" }, { "Cache-Control": "no-store" });
    return;
  }
  try {
    const { rows } = await query(
      "SELECT id, data, extract(epoch from created_at)::bigint AS created FROM gifts WHERE id = $1",
      [id]
    );
    if (!rows.length) {
      G.send(res, 404, { error: "not_found", message: "لم نعثر على هذه الهدية — تأكّد من الرابط" }, { "Cache-Control": "no-store" });
      return;
    }
    const row = rows[0];
    G.send(res, 200, { id: row.id, created: Number(row.created), gift: row.data }, {
      /* الهدية ثابتة لا تتغيّر: خزّنها في المتصفح وعلى الحافة */
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800"
    });
  } catch (e) {
    const noDb = e && e.code === "NO_DB_URL";
    if (process.env.NODE_ENV !== "production") console.error("gift read failed:", e && e.message);
    G.send(res, noDb ? 503 : 500, {
      error: noDb ? "db_unconfigured" : "db_error",
      message: "تعذّر الوصول إلى الهدية الآن — تحقّق من اتصالك ثم أعد المحاولة"
    }, { "Cache-Control": "no-store" });
  }
};
