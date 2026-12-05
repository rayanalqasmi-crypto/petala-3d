-- Petala 3D — مخطّط قاعدة البيانات (Neon PostgreSQL)
-- شغّل هذا الملف مرة واحدة في محرّر SQL داخل لوحة Neon.

CREATE TABLE IF NOT EXISTS gifts (
  id            TEXT        PRIMARY KEY,              -- معرّف عشوائي قصير (8 محارف)
  data          JSONB       NOT NULL,                 -- حالة الباقة كاملة كما يفهمها الموقع
  flowers       JSONB       NOT NULL,                 -- [[نوع, لون, عدد, اسم اللون], ...]
  tweaks        JSONB       NOT NULL DEFAULT '{}',    -- حجم/ارتفاع/بُعد/دوران كل وردة
  shape         SMALLINT    NOT NULL DEFAULT 0,       -- شكل الباقة
  wrap          SMALLINT    NOT NULL DEFAULT 0,       -- شكل التغليف
  wrap_color    SMALLINT    NOT NULL DEFAULT 0,       -- لون ورق التغليف
  ribbon_color  SMALLINT    NOT NULL DEFAULT 0,       -- لون الشريط
  decor         SMALLINT    NOT NULL DEFAULT 0,       -- جيبسوفيلا/أوكالبتوس/أوراق (بتّات)
  card_design   SMALLINT    NOT NULL DEFAULT 0,       -- تصميم بطاقة الإهداء
  card_color    SMALLINT    NOT NULL DEFAULT 0,       -- لون البطاقة
  message       TEXT        NOT NULL DEFAULT '',      -- رسالة الإهداء (اختيارية)
  sender        TEXT        NOT NULL DEFAULT '',      -- اسم المرسل (اختياري)
  recipient     TEXT        NOT NULL DEFAULT '',      -- اسم المستلم (اختياري)
  ip_hash       TEXT,                                 -- بصمة مجهولة للحدّ من الإساءة فقط
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- للحدّ من الطلبات المفرطة لكل مصدر خلال ساعة
CREATE INDEX IF NOT EXISTS gifts_ip_created_idx ON gifts (ip_hash, created_at DESC);
CREATE INDEX IF NOT EXISTS gifts_created_idx    ON gifts (created_at DESC);
