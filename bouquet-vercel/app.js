/* باقة من تصميمك — محرّك ثلاثي الأبعاد لتأليف باقات الورد
   كل الأشكال والخامات مولَّدة داخل الصفحة: لا توجد ملفات أو مكتبات خارجية غير three.min.js المضمّنة. */
(function () {
  "use strict";

  /* ============ بيانات التصميم ============ */

  var FLOWERS = {
    rose: {
      label: "ورد جوري", note: "طبقات كثيفة",
      mul: 1.0, dense: 1.0,
      petal: { len: 0.54, wid: 0.32, pw: 0.8, pe: 0.72, ruffle: 0.05, ripple: 0.025 },
      layers: [
        { n: 3, tilt: 12, r: 0.012, y: 0.12, s: 0.40, curl: 2.3, cup: 1.00, twist: 0.5, az: 0.0 },
        { n: 4, tilt: 22, r: 0.035, y: 0.09, s: 0.52, curl: 1.95, cup: 0.90, twist: 0.4, az: 0.7 },
        { n: 5, tilt: 34, r: 0.060, y: 0.06, s: 0.65, curl: 1.60, cup: 0.78, twist: 0.3, az: 1.3 },
        { n: 6, tilt: 48, r: 0.090, y: 0.03, s: 0.78, curl: 1.20, cup: 0.62, twist: 0.2, az: 1.9 },
        { n: 7, tilt: 64, r: 0.115, y: 0.00, s: 0.90, curl: 0.80, cup: 0.46, twist: 0.1, az: 2.5 },
        { n: 8, tilt: 82, r: 0.135, y: -0.04, s: 1.00, curl: 0.35, cup: 0.28, twist: 0.0, az: 3.1 },
        { n: 7, tilt: 100, r: 0.145, y: -0.08, s: 0.94, curl: -0.30, cup: 0.02, twist: 0.0, az: 3.7 }
      ],
      calyx: { n: 5, tilt: 136, r: 0.12, y: -0.13, s: 0.5 },
      colors: [
        { name: "أحمر قانٍ", hex: "#a3182f" },
        { name: "وردي فاتح", hex: "#eda6b6" },
        { name: "أبيض عاجي", hex: "#f7efe4" },
        { name: "خوخي", hex: "#eea583" },
        { name: "أصفر ذهبي", hex: "#e9c268" },
        { name: "عنّابي غامق", hex: "#5d1b2f" },
        { name: "شمبانيا", hex: "#ecd9c2" },
        { name: "موف عتيق", hex: "#c28ea0" },
        { name: "نود ترابي", hex: "#e3bda9" }
      ]
    },
    tulip: {
      label: "توليب", note: "كأس مغلق",
      mul: 0.98, dense: 0.95,
      petal: { len: 0.62, wid: 0.26, pw: 0.86, pe: 0.55, ruffle: 0.0, ripple: 0.012 },
      layers: [
        { n: 3, tilt: 10, r: 0.045, y: 0.00, s: 0.92, curl: 0.6, cup: 1.0, twist: 0.15, az: 0.0 },
        { n: 3, tilt: 16, r: 0.062, y: -0.02, s: 1.00, curl: 0.45, cup: 0.92, twist: 0.1, az: 1.05 }
      ],
      center: "tulip",
      colors: [
        { name: "أحمر", hex: "#c22939" },
        { name: "أصفر", hex: "#eec254" },
        { name: "وردي", hex: "#e78ca6" },
        { name: "أبيض", hex: "#f9f3ec" },
        { name: "بنفسجي", hex: "#7a4e96" },
        { name: "مرجاني", hex: "#ec7e5e" }
      ]
    },
    peony: {
      label: "بيوني", note: "مكشكش وممتلئ",
      mul: 1.18, dense: 1.1,
      petal: { len: 0.5, wid: 0.36, pw: 0.78, pe: 0.7, ruffle: 0.08, ripple: 0.05 },
      layers: [
        { n: 6, tilt: 18, r: 0.025, y: 0.10, s: 0.38, curl: 2.1, cup: 0.95, twist: 0.5, az: 0.0 },
        { n: 8, tilt: 30, r: 0.05, y: 0.07, s: 0.50, curl: 1.8, cup: 0.82, twist: 0.4, az: 0.5 },
        { n: 9, tilt: 44, r: 0.08, y: 0.04, s: 0.64, curl: 1.45, cup: 0.68, twist: 0.3, az: 1.0 },
        { n: 10, tilt: 60, r: 0.11, y: 0.01, s: 0.80, curl: 1.05, cup: 0.5, twist: 0.2, az: 1.5 },
        { n: 11, tilt: 78, r: 0.135, y: -0.03, s: 0.93, curl: 0.6, cup: 0.32, twist: 0.1, az: 2.0 },
        { n: 11, tilt: 95, r: 0.15, y: -0.07, s: 1.0, curl: 0.1, cup: 0.14, twist: 0.0, az: 2.5 },
        { n: 8, tilt: 112, r: 0.155, y: -0.11, s: 0.9, curl: -0.4, cup: -0.02, twist: 0.0, az: 3.0 }
      ],
      calyx: { n: 5, tilt: 130, r: 0.13, y: -0.14, s: 0.55 },
      center: "peony",
      colors: [
        { name: "وردي عتيق", hex: "#e299ab" },
        { name: "فوشيا", hex: "#c44b76" },
        { name: "أبيض ثلجي", hex: "#f9f4ef" },
        { name: "مرجاني فاتح", hex: "#ea9079" },
        { name: "كريمي", hex: "#f1dcc8" }
      ]
    },
    orchid: {
      label: "أوركيد", note: "بتلات منفرشة",
      mul: 1.04, dense: 0.9,
      petal: { len: 0.58, wid: 0.23, pw: 0.6, pe: 0.9, ruffle: 0.035, ripple: 0.02 },
      layers: [
        { n: 3, tilt: 88, r: 0.05, y: 0.00, s: 1.00, curl: -0.35, cup: -0.12, twist: 0.1, az: 1.57 },
        { n: 2, tilt: 84, r: 0.05, y: 0.012, s: 1.05, curl: -0.25, cup: -0.06, twist: 0.1, az: 0.52, wide: true },
        { n: 1, tilt: 100, r: 0.05, y: -0.01, s: 0.88, curl: 0.6, cup: 0.9, twist: 0, az: 4.71, key: "lip", wide: true }
      ],
      center: "orchid",
      colors: [
        { name: "بنفسجي", hex: "#8a60ab" },
        { name: "أبيض", hex: "#fbf5f3" },
        { name: "فوشيا", hex: "#ba4f85" },
        { name: "أخضر فاتح", hex: "#b9ce9d" },
        { name: "أصفر ليموني", hex: "#ebc657" }
      ]
    },
    lily: {
      label: "ليلي", note: "بتلات مرتدّة",
      mul: 1.22, dense: 0.85,
      petal: { len: 0.86, wid: 0.2, pw: 0.66, pe: 0.82, ruffle: 0.05, ripple: 0.03 },
      layers: [
        { n: 3, tilt: 62, r: 0.04, y: 0.0, s: 1.0, curl: -1.25, cup: 0.5, twist: 0.12, az: 0.0 },
        { n: 3, tilt: 70, r: 0.04, y: -0.01, s: 0.94, curl: -1.15, cup: 0.45, twist: 0.12, az: 1.05 }
      ],
      center: "lily",
      colors: [
        { name: "أبيض نقي", hex: "#faf5ee" },
        { name: "وردي", hex: "#e79dad" },
        { name: "برتقالي", hex: "#e88f5c" },
        { name: "أصفر", hex: "#eccb6d" },
        { name: "فوشيا", hex: "#c05f8a" }
      ]
    },
    hydrangea: {
      label: "هدرانجيا", note: "كرة أزهار صغيرة",
      mul: 1.0, dense: 1.25,
      petal: { len: 0.2, wid: 0.15, pw: 0.78, pe: 0.62, ruffle: 0.02, ripple: 0.015 },
      layers: [],
      center: "hydrangea",
      colors: [
        { name: "أزرق باهت", hex: "#a3b8d2" },
        { name: "وردي باودري", hex: "#ebb5c1" },
        { name: "أبيض مخضرّ", hex: "#eef0e2" },
        { name: "بنفسجي فاتح", hex: "#b5a1c9" },
        { name: "أخضر عتيق", hex: "#c3cfa4" }
      ]
    },
    sunflower: {
      label: "عبّاد الشمس", note: "قرص كبير",
      mul: 1.3, dense: 0.8,
      petal: { len: 0.8, wid: 0.16, pw: 0.65, pe: 1.0, ruffle: 0.05, ripple: 0.04 },
      layers: [
        { n: 13, tilt: 74, r: 0.3, y: 0.0, s: 1.0, curl: -0.45, cup: 0.35, twist: 0.1, az: 0.0 },
        { n: 13, tilt: 86, r: 0.31, y: -0.03, s: 0.88, curl: -0.3, cup: 0.3, twist: 0.1, az: 0.24 }
      ],
      center: "sunflower",
      colors: [
        { name: "أصفر شمسي", hex: "#e8b848" },
        { name: "ذهبي داكن", hex: "#d49a3a" },
        { name: "أصفر فاتح", hex: "#f1d789" },
        { name: "برونزي", hex: "#bf8450" }
      ]
    }
  };
  var TYPE_ORDER = ["rose", "peony", "tulip", "lily", "hydrangea", "orchid", "sunflower"];

  var WRAPS = [
    { id: "cone", label: "مخروطي" },
    { id: "round", label: "مستدير" },
    { id: "square", label: "مربّع" },
    { id: "ruffle", label: "مكشكش" }
  ];
  var WRAP_COLORS = [
    { name: "كرافت بيج", hex: "#d9bb98" },
    { name: "وردي باودري", hex: "#f2cdd6" },
    { name: "أبيض لؤلؤي", hex: "#fbf6f1" },
    { name: "رمادي فاتح", hex: "#d8d2ca" },
    { name: "أسود مطفي", hex: "#3b3436" },
    { name: "شفاف", hex: "#f7f2ef", clear: true },
    { name: "زيتي مطفي", hex: "#8e9a86" },
    { name: "كحلي داكن", hex: "#424f66" },
    { name: "موف دخاني", hex: "#b9a3ad" }
  ];
  var RIBBON_COLORS = [
    { name: "ساتان وردي", hex: "#e4a0b1" },
    { name: "ذهبي", hex: "#cfa44c" },
    { name: "أبيض حريري", hex: "#f8f1e9" },
    { name: "بيج", hex: "#cbae91" },
    { name: "أحمر", hex: "#a71f3a" },
    { name: "بنفسجي", hex: "#8f6ca6" },
    { name: "شمبانيا", hex: "#e3cfae" },
    { name: "زيتي", hex: "#8d9a85" },
    { name: "عنّابي", hex: "#6b2335" }
  ];
  var SHAPES = [
    { id: "dome", label: "دائرية" },
    { id: "heart", label: "قلب" },
    { id: "tall", label: "طولية" },
    { id: "free", label: "غير متماثلة" }
  ];
  var CARD_COLORS = [
    { name: "كريمي", hex: "#fdf6ec" },
    { name: "وردي", hex: "#f8dde3" },
    { name: "بيج", hex: "#eadbc6" },
    { name: "أبيض", hex: "#ffffff" }
  ];
  var CARD_DESIGNS = [
    { id: "classic", label: "كلاسيكي" },
    { id: "romantic", label: "رومانسي" },
    { id: "minimal", label: "بسيط" },
    { id: "floral", label: "أزهار" }
  ];
  var LEAF_HEX = "#6f8f58", STEM_HEX = "#6d8a55", EUC_HEX = "#9db39a", GYP_HEX = "#fbf7ef";
  var MAX_FLOWERS = 48;

  /* ============ الحالة ============ */

  /* نصّ البطاقة المبدئي يتبع اللغة، أمّا ما يكتبه المستخدم فلا يُمسّ */
  function defaultCardText(l) {
    var d = window.I18N && window.I18N.dict[l || (window.I18N ? window.I18N.get() : "ar")];
    return (d && d["ph.cardText"]) || "كل عام وأنتِ بخير";
  }
  function isDefaultCardText(s) {
    if (!window.I18N) return false;
    for (var i = 0; i < window.I18N.supported.length; i++) {
      if (s === defaultCardText(window.I18N.supported[i])) return true;
    }
    return false;
  }

  function defaultState() {
    return {
      groups: [
        { id: 1, type: "rose", hex: "#f0a6ba", cname: "وردي فاتح", count: 9 },
        { id: 2, type: "peony", hex: "#fcf6f2", cname: "أبيض ثلجي", count: 5 },
        { id: 3, type: "rose", hex: "#eed9bf", cname: "شمبانيا", count: 5 },
        { id: 4, type: "hydrangea", hex: "#9fb6d8", cname: "أزرق باهت", count: 2 }
      ],
      nextId: 5,
      wrap: "cone",
      wrapColor: 0,
      ribbonColor: 0,
      shape: "dome",
      decor: { gyp: true, euc: true, leaves: true },
      tweaks: {},
      card: { on: true, text: defaultCardText(), sign: "", color: 0, design: 0, to: "" },
      gift: { msg: "", to: "", from: "" }
    };
  }
  var state = defaultState();
  var picker = { type: "rose", hex: "#f0a6ba", cname: "وردي فاتح", count: 7 };

  /* ============ الترجمة ============ */
  /* النصوص كلها في i18n.js. هنا تُربط مفاتيحها ببيانات التصميم فقط. */
  var I18 = window.I18N;
  function tr(k, v) { return I18 ? I18.t(k, v) : k; }
  function lang() { return I18 ? I18.get() : "ar"; }

  var COLOR_KEYS = {
    rose: ["c.crimson", "c.lightPink", "c.ivory", "c.peach", "c.gold", "c.burgundy", "c.champagne", "c.mauve", "c.nude"],
    tulip: ["c.red", "c.yellow", "c.pink", "c.white", "c.purple", "c.coral"],
    peony: ["c.antiquePink", "c.fuchsia", "c.snowWhite", "c.lightCoral", "c.cream"],
    orchid: ["c.purple", "c.white", "c.fuchsia", "c.lightGreen", "c.lemon"],
    lily: ["c.pureWhite", "c.pink", "c.orange", "c.yellow", "c.fuchsia"],
    hydrangea: ["c.paleBlue", "c.powderPink", "c.greenWhite", "c.lightPurple", "c.antiqueGreen"],
    sunflower: ["c.sunYellow", "c.darkGold", "c.lightYellow", "c.bronze"]
  };
  var WRAP_COLOR_KEYS = ["c.kraftBeige", "c.powderPink", "c.pearlWhite", "c.lightGrey", "c.matteBlack",
    "c.clear", "c.matteOlive", "c.navy", "c.smokyMauve"];
  var RIBBON_COLOR_KEYS = ["c.satinPink", "c.goldPlain", "c.silkWhite", "c.beige", "c.red",
    "c.purple", "c.champagne", "c.olive", "c.wine"];
  var CARD_COLOR_KEYS = ["c.cream", "c.pink", "c.beige", "c.white"];
  /* ألوان نُسخ سابقة: تُترجم الهدايا القديمة بدل عرض اسمها المخزَّن كما هو */
  var LEGACY_COLOR_KEYS = {
      "#b4132c": "c.crimson",
      "#f0a6ba": "c.lightPink",
      "#fbf2e9": "c.ivory",
      "#f3a177": "c.peach",
      "#efc44f": "c.gold",
      "#6e1f38": "c.burgundy",
      "#eed9bf": "c.champagne",
      "#cf2438": "c.red",
      "#f2c233": "c.yellow",
      "#ec8aa9": "c.pink",
      "#fcf5ef": "c.white",
      "#79479a": "c.purple",
      "#f1744f": "c.coral",
      "#e596aa": "c.antiquePink",
      "#cf4477": "c.fuchsia",
      "#fcf6f2": "c.snowWhite",
      "#ef8c73": "c.lightCoral",
      "#f4decb": "c.cream",
      "#8a58b2": "c.purple",
      "#fbf5f3": "c.white",
      "#c2448a": "c.fuchsia",
      "#b9ce9d": "c.lightGreen",
      "#ebc657": "c.lemon",
      "#fdf8f3": "c.pureWhite",
      "#eb9ab0": "c.pink",
      "#ef8a46": "c.orange",
      "#f0cb57": "c.yellow",
      "#c9578f": "c.fuchsia",
      "#9fb6d8": "c.paleBlue",
      "#eeb3c4": "c.powderPink",
      "#eef0e2": "c.greenWhite",
      "#b79fd0": "c.lightPurple",
      "#c3cfa4": "c.antiqueGreen",
      "#f0bb2a": "c.sunYellow",
      "#dd9a1c": "c.darkGold",
      "#f6d978": "c.lightYellow",
      "#c87f3a": "c.bronze"
  };

  (function bindKeys() {
    TYPE_ORDER.forEach(function (id) {
      var d = FLOWERS[id];
      d.key = "flower." + id;
      d.noteKey = "flower." + id + ".note";
      (COLOR_KEYS[id] || []).forEach(function (k, i) { if (d.colors[i]) d.colors[i].key = k; });
    });
    WRAP_COLORS.forEach(function (c, i) { c.key = WRAP_COLOR_KEYS[i]; });
    RIBBON_COLORS.forEach(function (c, i) { c.key = RIBBON_COLOR_KEYS[i]; });
    CARD_COLORS.forEach(function (c, i) { c.key = CARD_COLOR_KEYS[i]; });
    WRAPS.forEach(function (w) { w.key = "wrap." + w.id; });
    SHAPES.forEach(function (s) { s.key = "shape." + s.id; });
    CARD_DESIGNS.forEach(function (d) { d.key = "design." + d.id; });
  })();

  /* الاسم المعروض لعنصر لون، والاسم المخزَّن يبقى عربيًا دائمًا حفاظًا على الهدايا */
  function swName(c) { return c && c.key ? tr(c.key) : ((c && c.name) || ""); }
  function fLabel(type) { return tr("flower." + type); }
  function dispColor(type, hex, stored) {
    var list = (FLOWERS[type] && FLOWERS[type].colors) || [], h = String(hex || "").toLowerCase(), i;
    for (i = 0; i < list.length; i++) if (list[i].hex.toLowerCase() === h) return tr(list[i].key);
    if (LEGACY_COLOR_KEYS[h]) return tr(LEGACY_COLOR_KEYS[h]);
    return stored || tr("label.customColor");
  }

  /* ============ أدوات عامة ============ */

  var AR_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  function ar(n) {
    if (lang() !== "ar") return String(n);
    return String(n).replace(/[0-9]/g, function (d) { return AR_DIGITS[+d]; });
  }
  function el(id) { return document.getElementById(id); }
  function rng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function totalFlowers() {
    return state.groups.reduce(function (a, g) { return a + g.count; }, 0);
  }
  var toastTimer;
  function toast(msg) {
    var t = el("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }
  function colorsOf(type) { return FLOWERS[type].colors; }
  function nameForHex(type, hex) {
    var list = colorsOf(type);
    for (var i = 0; i < list.length; i++) if (list[i].hex.toLowerCase() === hex.toLowerCase()) return list[i].name;
    return "لون مخصّص";   /* القيمة المخزَّنة تبقى عربية؛ العرض يُترجَم في dispColor */
  }

  /* ============ المحرّك ============ */
  function bootEngine() {
    if (window.THREE) { start(); return; }
    showEngineError();
  }
  function showEngineError() {
    var box = el("loading");
    box.style.display = "grid";
    box.innerHTML = '<div><p style="margin:0 0 8px;font-weight:700;color:#43342f"></p>' +
      '<p style="margin:0 0 4px"></p><p style="margin:0"></p></div>';
    var ps = box.querySelectorAll("p");
    ps[0].textContent = tr("err.webglTitle");
    ps[1].textContent = tr("err.webglBody");
    ps[2].textContent = tr("err.webglHint");
  }

  /* ============ خامات مرسومة داخل الصفحة ============ */
  var TEX = {};
  function canvas2d(w, h) {
    var c = document.createElement("canvas");
    c.width = w; c.height = h;
    return c;
  }
  function noiseOn(ctx, w, h, amount, alpha) {
    var img = ctx.getImageData(0, 0, w, h), d = img.data;
    for (var i = 0; i < d.length; i += 4) {
      var n = (Math.random() - 0.5) * amount;
      d[i] = Math.max(0, Math.min(255, d[i] + n));
      d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
      d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
      if (alpha != null) d[i + 3] = alpha;
    }
    ctx.putImageData(img, 0, 0);
  }
  /* u أفقيًا عبر عرض البتلة، v رأسيًا من القاعدة إلى الطرف */
  function petalCanvas(S) {
    var c = canvas2d(S, S), x = c.getContext("2d");
    var g = x.createLinearGradient(0, S, 0, 0);
    g.addColorStop(0, "#8c8c8c");     /* القاعدة أغمق (رمادي محايد يحفظ درجة اللون) */
    g.addColorStop(0.22, "#c2c2c2");
    g.addColorStop(0.6, "#e6e6e6");
    g.addColorStop(1, "#f4f4f4");
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    /* حوافّ أفتح قليلاً */
    var side = x.createLinearGradient(0, 0, S, 0);
    side.addColorStop(0, "rgba(255,255,255,.34)");
    side.addColorStop(0.5, "rgba(255,255,255,0)");
    side.addColorStop(1, "rgba(255,255,255,.34)");
    x.fillStyle = side; x.fillRect(0, 0, S, S);
    /* عروق تتفرّع من القاعدة */
    x.lineCap = "round";
    for (var i = 0; i < 46; i++) {
      var sx = S * (0.46 + (Math.random() - 0.5) * 0.1);
      var ex = S * (i / 46 + (Math.random() - 0.5) * 0.04);
      x.beginPath();
      x.moveTo(sx, S);
      x.bezierCurveTo(sx + (ex - sx) * 0.25, S * 0.7, ex - (ex - sx) * 0.15, S * 0.35, ex, S * (0.02 + Math.random() * 0.12));
      x.strokeStyle = "rgba(128,128,128," + (0.05 + Math.random() * 0.07) + ")";
      x.lineWidth = 0.6 + Math.random() * 1.5;
      x.stroke();
    }
    noiseOn(x, S, S, 9);
    return c;
  }
  function heightToNormal(src, S, strength) {
    var sx = src.getContext("2d").getImageData(0, 0, S, S).data;
    var out = canvas2d(S, S), ox = out.getContext("2d");
    var img = ox.createImageData(S, S), d = img.data;
    var at = function (x, y) {
      x = (x + S) % S; y = (y + S) % S;
      var i = (y * S + x) * 4;
      return (sx[i] * 0.3 + sx[i + 1] * 0.59 + sx[i + 2] * 0.11) / 255;
    };
    for (var y = 0; y < S; y++) {
      for (var x = 0; x < S; x++) {
        var dx = (at(x + 1, y) - at(x - 1, y)) * strength;
        var dy = (at(x, y + 1) - at(x, y - 1)) * strength;
        var len = Math.sqrt(dx * dx + dy * dy + 1);
        var i = (y * S + x) * 4;
        d[i] = ((-dx / len) * 0.5 + 0.5) * 255;
        d[i + 1] = ((-dy / len) * 0.5 + 0.5) * 255;
        d[i + 2] = (1 / len) * 255;
        d[i + 3] = 255;
      }
    }
    ox.putImageData(img, 0, 0);
    return out;
  }
  function leafCanvas(S) {
    var c = canvas2d(S, S), x = c.getContext("2d");
    var g = x.createLinearGradient(0, S, 0, 0);
    g.addColorStop(0, "#8f8f8f");
    g.addColorStop(0.5, "#e2e2e2");
    g.addColorStop(1, "#d6d6d6");
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    x.strokeStyle = "rgba(110,110,110,.22)";
    x.lineWidth = S * 0.012;
    x.beginPath(); x.moveTo(S / 2, S); x.lineTo(S / 2, 0); x.stroke();
    for (var i = 1; i < 16; i++) {
      var y = S - (i / 16) * S;
      x.lineWidth = S * 0.005;
      x.beginPath(); x.moveTo(S / 2, y); x.quadraticCurveTo(S * 0.72, y - S * 0.03, S * 0.93, y - S * 0.09); x.stroke();
      x.beginPath(); x.moveTo(S / 2, y); x.quadraticCurveTo(S * 0.28, y - S * 0.03, S * 0.07, y - S * 0.09); x.stroke();
    }
    noiseOn(x, S, S, 12);
    return c;
  }
  function paperCanvas(S) {
    var c = canvas2d(S, S), x = c.getContext("2d");
    x.fillStyle = "#ededed"; x.fillRect(0, 0, S, S);
    for (var i = 0; i < 900; i++) {
      x.strokeStyle = "rgba(125,125,125," + (0.02 + Math.random() * 0.05) + ")";
      x.lineWidth = 0.5 + Math.random();
      var y = Math.random() * S, len = 20 + Math.random() * 120, xx = Math.random() * S;
      x.beginPath(); x.moveTo(xx, y); x.lineTo(xx + len, y + (Math.random() - 0.5) * 6); x.stroke();
    }
    noiseOn(x, S, S, 10);
    return c;
  }
  function satinCanvas(S) {
    var c = canvas2d(S, S), x = c.getContext("2d");
    var g = x.createLinearGradient(0, 0, 0, S);
    g.addColorStop(0, "#9b9b9b");
    g.addColorStop(0.3, "#f6f6f6");
    g.addColorStop(0.52, "#cbcbcb");
    g.addColorStop(0.75, "#fafafa");
    g.addColorStop(1, "#929292");
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    for (var i = 0; i < 160; i++) {
      x.fillStyle = "rgba(255,255,255," + (0.03 + Math.random() * 0.05) + ")";
      x.fillRect(0, Math.random() * S, S, 0.6 + Math.random() * 1.6);
    }
    return c;
  }
  function discCanvas(S) {
    var c = canvas2d(S, S), x = c.getContext("2d");
    x.fillStyle = "#3a2417"; x.fillRect(0, 0, S, S);
    var cx = S / 2, cy = S / 2;
    for (var i = 0; i < 900; i++) {
      var t = i / 900;
      var rr = Math.sqrt(t) * S * 0.47;
      var a = i * 2.39996;
      var px = cx + Math.cos(a) * rr, py = cy + Math.sin(a) * rr;
      var sz = S * 0.012 * (1 - t * 0.35);
      x.fillStyle = t < 0.55 ? "rgba(28,16,10,.9)" : "rgba(86,56,26,.85)";
      x.beginPath(); x.ellipse(px, py, sz, sz * 0.72, a, 0, 6.3); x.fill();
      x.fillStyle = "rgba(190,150,80,.22)";
      x.beginPath(); x.ellipse(px - sz * 0.25, py - sz * 0.25, sz * 0.4, sz * 0.3, a, 0, 6.3); x.fill();
    }
    var ring = x.createRadialGradient(cx, cy, S * 0.3, cx, cy, S * 0.5);
    ring.addColorStop(0, "rgba(120,80,30,0)");
    ring.addColorStop(1, "rgba(190,140,50,.5)");
    x.fillStyle = ring; x.fillRect(0, 0, S, S);
    return c;
  }
  function makeTexture(cv, repeat) {
    var t = new THREE.CanvasTexture(cv);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    if (repeat) t.repeat.set(repeat[0], repeat[1]);
    t.anisotropy = 4;
    if ("colorSpace" in t && THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    else if ("encoding" in t && THREE.sRGBEncoding) t.encoding = THREE.sRGBEncoding;
    return t;
  }
  function makeDataTexture(cv) {   /* خرائط غير لونية: بلا تحويل ألوان */
    var t = new THREE.CanvasTexture(cv);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 4;
    return t;
  }
  function buildTextures() {
    var S = 512;
    var pc = petalCanvas(S);
    TEX.petal = makeTexture(pc);
    TEX.petalNormal = makeDataTexture(heightToNormal(pc, S, 2.2));
    var lc = leafCanvas(256);
    TEX.leaf = makeTexture(lc);
    TEX.leafNormal = makeDataTexture(heightToNormal(lc, 256, 1.6));
    var pa = paperCanvas(512);
    TEX.paper = makeTexture(pa);
    TEX.paperNormal = makeDataTexture(heightToNormal(pa, 512, 1.1));
    TEX.satin = makeTexture(satinCanvas(256));
    TEX.disc = makeTexture(discCanvas(256));
    TEX.card = makeTexture(cardCanvas(state.card.text, state.card.sign,
      CARD_COLORS[state.card.color].hex, state.card.design, state.card.to));
  }

  /* ============ نماذج GLB/GLTF الخارجية (اختيارية) ============ */
  /* إن وُجد الملف models/manifest.json تُستخدم النماذج بدل المجسّمات المولّدة.
     صيغة الملف موضّحة في models/README.txt */
  var MODELS = {}, glbMats = {}, modelNames = [];

  /* إعادة بناء الهندسة في مصفوفات نظيفة: يتعامل مع البيانات المتشابكة أو المضغوطة */
  function sanitizeGeo(src) {
    var pos = src.getAttribute("position");
    if (!pos) return null;
    if (!src.getAttribute("normal")) src.computeVertexNormals();
    var nor = src.getAttribute("normal"), uv = src.getAttribute("uv"), col = src.getAttribute("color");
    var n = pos.count, P = new Float32Array(n * 3), N = new Float32Array(n * 3),
      U = new Float32Array(n * 2), C = new Float32Array(n * 3), i;
    for (i = 0; i < n; i++) {
      P[i * 3] = pos.getX(i); P[i * 3 + 1] = pos.getY(i); P[i * 3 + 2] = pos.getZ(i);
      if (nor) { N[i * 3] = nor.getX(i); N[i * 3 + 1] = nor.getY(i); N[i * 3 + 2] = nor.getZ(i); }
      if (uv) { U[i * 2] = uv.getX(i); U[i * 2 + 1] = uv.getY(i); }
      if (col) { C[i * 3] = col.getX(i); C[i * 3 + 1] = col.getY(i); C[i * 3 + 2] = col.getZ(i); }
      else { C[i * 3] = C[i * 3 + 1] = C[i * 3 + 2] = 1; }
    }
    var idx;
    if (src.index) {
      idx = new Uint32Array(src.index.count);
      for (i = 0; i < idx.length; i++) idx[i] = src.index.getX(i);
    } else {
      idx = new Uint32Array(n);
      for (i = 0; i < n; i++) idx[i] = i;
    }
    var g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(P, 3));
    g.setAttribute("normal", new THREE.BufferAttribute(N, 3));
    g.setAttribute("uv", new THREE.BufferAttribute(U, 2));
    g.setAttribute("color", new THREE.BufferAttribute(C, 3));
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    return g;
  }

  function normalizeModel(root, cfg) {
    root.updateMatrixWorld(true);
    var raw = [], box = new THREE.Box3();
    root.traverse(function (o) {
      if (o.isMesh && o.geometry) {
        var g = sanitizeGeo(o.geometry);
        if (!g) return;
        g.applyMatrix4(o.matrixWorld);
        var name = (((o.material && o.material.name) || "") + " " + (o.name || "")).toLowerCase();
        var re = cfg.petalMaterials && cfg.petalMaterials.length
          ? new RegExp(cfg.petalMaterials.join("|"), "i")
          : /petal|flower|bloom|rose|blossom|bud/i;
        raw.push({ g: g, colorable: re.test(name), mat: o.material });
        g.computeBoundingBox();
        box.union(g.boundingBox);
      }
    });
    if (!raw.length) return null;
    var size = box.getSize(new THREE.Vector3());
    var ctr = box.getCenter(new THREE.Vector3());
    var hgt = Math.max(1e-4, size.y);
    var k = (cfg.scale || 1) / hgt;                       /* الارتفاع = 1 ثم يُضرب بمقياس النوع */
    var M = new THREE.Matrix4();
    if (cfg.rotateX) M.multiply(new THREE.Matrix4().makeRotationX(cfg.rotateX * Math.PI / 180));
    if (cfg.rotateY) M.multiply(new THREE.Matrix4().makeRotationY(cfg.rotateY * Math.PI / 180));
    var T = new THREE.Matrix4().makeTranslation(-ctr.x,
      cfg.anchor === "base" ? -box.min.y : -ctr.y, -ctr.z);   /* الافتراضي: مركز الزهرة عند الأصل */
    var S = new THREE.Matrix4().makeScale(k, k, k);
    var full = new THREE.Matrix4().multiplyMatrices(S, M).multiply(T);
    var parts = [], mi = 0;
    for (var i = 0; i < raw.length; i++) {
      raw[i].g.applyMatrix4(full);
      if (raw[i].colorable) parts.push({ key: "petal", geo: raw[i].g });
      else {
        var mk = "glb_" + (cfg.id || "m") + "_" + (mi++);
        glbMats[mk] = raw[i].mat;
        parts.push({ key: mk, geo: raw[i].g });
      }
    }
    return parts;
  }

  function loadModels(done) {
    if (!window.GLTFLoader || !window.fetch) { done(); return; }
    if (location.protocol !== "http:" && location.protocol !== "https:") { done(); return; }
    var base = "/models/";
    fetch(base + "manifest.json").then(function (r) {
      return r.ok ? r.json() : null;
    }).then(function (man) {
      if (!man) { done(); return; }
      var entries = Object.keys(man).filter(function (t) { return FLOWERS[t] && man[t] && man[t].file; });
      if (!entries.length) { done(); return; }
      var loader = new window.GLTFLoader();
      if (window.MeshoptDecoder) { try { loader.setMeshoptDecoder(window.MeshoptDecoder); } catch (e) { } }
      if (window.DRACOLoader) {
        try {
          var dl = new window.DRACOLoader();
          dl.setDecoderPath(base);
          loader.setDRACOLoader(dl);
        } catch (e) { }
      }
      var left = entries.length;
      entries.forEach(function (t) {
        var cfg = man[t];
        cfg.id = t;
        loader.load(base + cfg.file, function (gltf) {
          try {
            var parts = normalizeModel(gltf.scene || gltf.scenes[0], cfg);
            if (parts && parts.length) {
              MODELS[t] = parts;
              modelNames.push(FLOWERS[t].label);
            }
          } catch (e) { if (window.console) console.warn("GLB:", t, e); }
          if (--left === 0) done();
        }, null, function (err) {
          if (window.console) console.warn("تعذّر تحميل النموذج " + cfg.file, err);
          if (--left === 0) done();
        });
      });
    }).catch(function () { done(); });
  }

  /* ============ هندسة البتلة ============ */
  /* البتلة تنمو على المحور +Y. القيم الموجبة لـ curl/cup تعني انحناءً للداخل (نحو -Z). */
  var LOD = 1;
  function petalGeometry(o) {
    var segU = Math.max(8, Math.round((o.segU || 16) * LOD));
    var segV = Math.max(9, Math.round((o.segV || 14) * Math.max(0.8, LOD)));
    var len = o.len, wid = o.wid;
    var curl = o.curl || 0, cup = o.cup || 0, ruffle = o.ruffle || 0;
    var ripple = o.ripple || 0, twist = o.twist || 0;
    var pw = o.pw || 0.62, pe = o.pe || 0.5;
    var sy = [], sz = [], ty = [], tz = [];
    var y = 0, z = 0, ds = len / segU, i, j;
    for (i = 0; i <= segU; i++) {
      var u = i / segU;
      var a = -curl * Math.pow(u, 1.3);
      sy.push(y); sz.push(z);
      ty.push(Math.cos(a)); tz.push(Math.sin(a));
      y += Math.cos(a) * ds; z += Math.sin(a) * ds;
    }
    var pos = [], col = [], uv = [], idx = [];
    for (i = 0; i <= segU; i++) {
      var u2 = i / segU;
      var w = wid * Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(u2, pw))), pe);
      w *= 1 + ripple * 0.8 * Math.sin(u2 * Math.PI * 2.6);
      /* تدوير طرف البتلة بدل القطع الحادّ */
      var tipT = Math.max(0, (u2 - 0.84) / 0.16);
      if (tipT > 0) w *= Math.sqrt(Math.max(0, 1 - tipT * tipT * 0.92));
      var shade = 0.52 + 0.48 * Math.pow(u2, 0.5);
      var tw = twist * u2;                       /* التفاف حول محور البتلة */
      var ct = Math.cos(tw), st = Math.sin(tw);
      for (j = 0; j <= segV; j++) {
        var v = -1 + 2 * j / segV;
        var av = Math.abs(v);
        var nOff = cup * w * v * v
          + ruffle * w * Math.sin(v * Math.PI * 2) * u2 * u2
          + ripple * 0.45 * w * Math.sin(v * Math.PI * 2 + u2 * 3) * u2
          + 0.1 * w * Math.pow(av, 5) * (0.6 + u2);      /* لفّة خفيفة عند الحافّة */
        var xw = v * w;
        var x2 = xw * ct - nOff * st;             /* دوران المقطع العرضي */
        var n2 = xw * st + nOff * ct;
        pos.push(x2, sy[i] + n2 * tz[i], sz[i] - n2 * ty[i]);
        var sh = Math.min(1.0, shade * (1 - 0.1 * Math.pow(av, 2.2)));
        col.push(sh, sh, sh);
        uv.push(j / segV, u2);
      }
    }
    for (i = 0; i < segU; i++) {
      for (j = 0; j < segV; j++) {
        var a0 = i * (segV + 1) + j, b0 = a0 + 1, c0 = a0 + segV + 1, d0 = c0 + 1;
        idx.push(a0, c0, b0, b0, c0, d0);
      }
    }
    var g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  function tint(geo, mul, warm) {
    var c = geo.getAttribute("color");
    if (!c) return geo;
    var mr = mul * (1 + (warm || 0)), mg = mul, mb = mul * (1 - (warm || 0));
    for (var i = 0; i < c.count; i++) c.setXYZ(i, c.getX(i) * mr, c.getY(i) * mg, c.getZ(i) * mb);
    return geo;
  }

  /* دمج الأشكال مع الحفاظ على الفهرسة وإحداثيات الخامة */
  function mergeGeos(list) {
    var geos = [], verts = 0, inds = 0, i, k;
    for (i = 0; i < list.length; i++) {
      var g = list[i];
      var count = g.getAttribute("position").count;
      if (!g.getAttribute("normal")) g.computeVertexNormals();
      if (!g.getAttribute("uv")) {
        var u = new Float32Array(count * 2);
        g.setAttribute("uv", new THREE.BufferAttribute(u, 2));
      }
      if (!g.getAttribute("color")) {
        var cc = new Float32Array(count * 3);
        for (k = 0; k < cc.length; k++) cc[k] = 1;
        g.setAttribute("color", new THREE.BufferAttribute(cc, 3));
      }
      if (!g.index) {
        var ia = new Uint32Array(count);
        for (k = 0; k < count; k++) ia[k] = k;
        g.setIndex(new THREE.BufferAttribute(ia, 1));
      }
      verts += count; inds += g.index.count;
      geos.push(g);
    }
    var P = new Float32Array(verts * 3), N = new Float32Array(verts * 3),
      C = new Float32Array(verts * 3), U = new Float32Array(verts * 2),
      I = new Uint32Array(inds);
    var vo = 0, io = 0;
    for (i = 0; i < geos.length; i++) {
      var gg = geos[i], n = gg.getAttribute("position").count;
      P.set(gg.getAttribute("position").array, vo * 3);
      N.set(gg.getAttribute("normal").array, vo * 3);
      C.set(gg.getAttribute("color").array, vo * 3);
      U.set(gg.getAttribute("uv").array, vo * 2);
      var src = gg.index.array;
      for (k = 0; k < src.length; k++) I[io + k] = src[k] + vo;
      io += src.length; vo += n;
      gg.dispose();
    }
    var out = new THREE.BufferGeometry();
    out.setAttribute("position", new THREE.BufferAttribute(P, 3));
    out.setAttribute("normal", new THREE.BufferAttribute(N, 3));
    out.setAttribute("color", new THREE.BufferAttribute(C, 3));
    out.setAttribute("uv", new THREE.BufferAttribute(U, 2));
    out.setIndex(new THREE.BufferAttribute(I, 1));
    out.computeBoundingSphere();
    return out;
  }

  function compose(az, ty2, tz2, tiltX, scale, spinY) {
    var m = new THREE.Matrix4();
    m.multiplyMatrices(new THREE.Matrix4().makeRotationY(az), new THREE.Matrix4().makeTranslation(0, ty2, tz2));
    m.multiply(new THREE.Matrix4().makeRotationX(tiltX));
    if (spinY) m.multiply(new THREE.Matrix4().makeRotationY(spinY));
    m.multiply(new THREE.Matrix4().makeScale(scale, scale, scale));
    return m;
  }

  /* شريط مسطّح يتبع منحنى — للفيونكة وأطرافها */
  function ribbonStrip(points, width, twistAmt, closed) {
    var curve = new THREE.CatmullRomCurve3(points, !!closed);
    var N = Math.max(24, Math.round(40 * LOD));
    var pos = [], uv = [], idx = [], col = [];
    var up = new THREE.Vector3(0, 1, 0);
    for (var i = 0; i <= N; i++) {
      var t = i / N;
      var p = curve.getPoint(t), tg = curve.getTangent(t).normalize();
      var side = new THREE.Vector3().crossVectors(tg, up);
      if (side.lengthSq() < 1e-6) side.set(1, 0, 0);
      side.normalize();
      var nrm = new THREE.Vector3().crossVectors(side, tg).normalize();
      var ang = twistAmt * Math.sin(t * Math.PI * 1.1);
      var dir = side.clone().multiplyScalar(Math.cos(ang)).add(nrm.clone().multiplyScalar(Math.sin(ang)));
      var w = width * (0.82 + 0.18 * Math.sin(t * Math.PI));
      for (var j = 0; j <= 1; j++) {
        var s = j ? 1 : -1;
        var q = p.clone().add(dir.clone().multiplyScalar(s * w * 0.5));
        pos.push(q.x, q.y, q.z);
        uv.push(j, t * 3);
        var sh = 0.9 + 0.1 * j;
        col.push(sh, sh, sh);
      }
    }
    for (var k = 0; k < N; k++) {
      var a = k * 2;
      idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
    var g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  /* ============ الزهور ============ */
  /* نصف قطر البتلات الفعلي لكل نوع — يُحسب من الهندسة نفسها لا من مركز الزهرة */
  var BLOOM = {};
  function bloomRadius(type) {
    if (BLOOM[type] !== undefined) return BLOOM[type];
    var r = 0.45;
    try {
      var parts = buildFlower(type, rng(20261206));
      var mx = 0;
      for (var i = 0; i < parts.length; i++) {
        var k = parts[i].key;
        if (k !== "petal" && k !== "lip" && k !== "leaf") continue;
        var pa = parts[i].geo.getAttribute("position");
        for (var j = 0; j < pa.count; j++) {
          var x = pa.getX(j), y = pa.getY(j), z = pa.getZ(j);
          var d = Math.sqrt(x * x + y * y + z * z);
          if (d > mx) mx = d;
        }
      }
      if (mx > 0.05) r = mx;
    } catch (e) { /* احتياطي: نصف قطر تقريبي */ }
    BLOOM[type] = r;
    return r;
  }

  function buildFlower(type, rand) {
    var d = FLOWERS[type], parts = [], i, j;
    if (MODELS[type]) {                       /* نموذج GLB مُحمّل لهذا النوع */
      var src = MODELS[type], out = [];
      for (i = 0; i < src.length; i++) out.push({ key: src[i].key, geo: src[i].geo.clone() });
      return out;
    }
    var D = Math.PI / 180;
    for (i = 0; i < d.layers.length; i++) {
      var L = d.layers[i];
      for (j = 0; j < L.n; j++) {
        var az = L.az + j * Math.PI * 2 / L.n + (rand() - 0.5) * 0.22;
        var tilt = (L.tilt + (rand() - 0.5) * 9) * D;
        var s = L.s * (0.9 + rand() * 0.2);
        var g = petalGeometry({
          len: d.petal.len, wid: d.petal.wid * (L.wide ? 1.35 : 1),
          pw: d.petal.pw, pe: d.petal.pe, ruffle: d.petal.ruffle * (0.7 + rand() * 0.6),
          ripple: d.petal.ripple, curl: L.curl * 0.78 * (0.92 + rand() * 0.16),
          cup: L.cup * 0.52, twist: (L.twist || 0) * 0.7 * (rand() < 0.5 ? -1 : 1),
          segU: d.petal.segU, segV: d.petal.segV
        });
        g.applyMatrix4(compose(az, L.y, L.r, tilt, s, (rand() - 0.5) * 0.35));
        parts.push({ key: L.key || "petal", geo: g });
      }
    }
    if (d.calyx) {
      var C = d.calyx;
      for (j = 0; j < C.n; j++) {
        var gz = petalGeometry({ len: 0.42, wid: 0.1, pw: 0.5, pe: 1.1, curl: 0.5, cup: 0.3, segU: 8, segV: 5 });
        gz.applyMatrix4(compose(j * Math.PI * 2 / C.n + 0.4, C.y, C.r, C.tilt * D, C.s, 0));
        parts.push({ key: "leaf", geo: gz });
      }
    }
    var cen = d.center;
    if (cen === "tulip") {
      for (j = 0; j < 6; j++) {
        var st = new THREE.CylinderGeometry(0.016, 0.02, 0.22, 6, 1);
        st.applyMatrix4(compose(j * Math.PI / 3, 0.13, 0.038, 0.12, 1, 0));
        parts.push({ key: "dark", geo: st });
      }
      var tc = new THREE.SphereGeometry(0.055, 10, 8);
      tc.applyMatrix4(new THREE.Matrix4().makeTranslation(0, 0.05, 0));
      parts.push({ key: "dark", geo: tc });
    } else if (cen === "peony") {
      var dome = new THREE.SphereGeometry(0.085, 14, 10);
      dome.applyMatrix4(new THREE.Matrix4().makeScale(1, 0.62, 1).setPosition(0, 0.07, 0));
      parts.push({ key: "yellow", geo: dome });
      for (j = 0; j < 14; j++) {
        var fil = new THREE.CylinderGeometry(0.008, 0.01, 0.18, 5, 1);
        fil.applyMatrix4(compose(j * Math.PI * 2 / 14, 0.11, 0.08, 0.35, 1, 0));
        parts.push({ key: "yellow", geo: fil });
      }
    } else if (cen === "orchid") {
      var colm = new THREE.SphereGeometry(0.055, 12, 9);
      colm.applyMatrix4(new THREE.Matrix4().makeScale(0.8, 1.5, 0.8).setPosition(0, 0.05, 0.02));
      parts.push({ key: "yellow", geo: colm });
    } else if (cen === "lily") {
      var pist = new THREE.CylinderGeometry(0.012, 0.016, 0.56, 6, 1);
      pist.applyMatrix4(compose(0, 0.26, 0, 0.06, 1, 0));
      parts.push({ key: "yellow", geo: pist });
      for (j = 0; j < 6; j++) {
        var fl = new THREE.CylinderGeometry(0.01, 0.013, 0.46, 5, 1);
        fl.applyMatrix4(compose(j * Math.PI / 3, 0.21, 0.05, 0.26, 1, 0));
        parts.push({ key: "yellow", geo: fl });
        var anth = new THREE.SphereGeometry(0.038, 8, 6);
        anth.applyMatrix4(new THREE.Matrix4().makeScale(0.45, 0.45, 1.5)
          .premultiply(new THREE.Matrix4().makeRotationY(j * Math.PI / 3))
          .setPosition(Math.sin(j * Math.PI / 3) * 0.17, 0.43, Math.cos(j * Math.PI / 3) * 0.17));
        parts.push({ key: "dark", geo: anth });
      }
    } else if (cen === "sunflower") {
      var disc = new THREE.CylinderGeometry(0.34, 0.3, 0.1, 28, 1);
      disc.applyMatrix4(new THREE.Matrix4().makeTranslation(0, 0.02, 0));
      parts.push({ key: "disc", geo: disc });
      var cap = new THREE.SphereGeometry(0.34, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2);
      cap.applyMatrix4(new THREE.Matrix4().makeScale(1, 0.26, 1).setPosition(0, 0.06, 0));
      parts.push({ key: "disc", geo: cap });
    } else if (cen === "hydrangea") {
      /* كرة من أزهار رباعية صغيرة */
      var FL = Math.round(34 * (LOD > 0.8 ? 1 : 0.7)), up = new THREE.Vector3(0, 1, 0);
      for (j = 0; j < FL; j++) {
        var t = (j + 0.5) / FL;
        var phi = Math.acos(1 - 1.55 * t);
        var th2 = j * 2.39996;
        var dir = new THREE.Vector3(Math.sin(phi) * Math.cos(th2), Math.cos(phi), Math.sin(phi) * Math.sin(th2));
        var base = dir.clone().multiplyScalar(0.3);
        var q = new THREE.Quaternion().setFromUnitVectors(up, dir);
        var M = new THREE.Matrix4().compose(base, q, new THREE.Vector3(1, 1, 1));
        M.multiply(new THREE.Matrix4().makeRotationY(rand() * 6.28));
        for (var p4 = 0; p4 < 4; p4++) {
          var fp = petalGeometry({
            len: 0.21, wid: 0.15, pw: 0.62, pe: 0.5, curl: 0.25, cup: 0.2,
            ripple: 0.05, segU: 6, segV: 5
          });
          fp.applyMatrix4(compose(p4 * Math.PI / 2 + 0.3, 0, 0.02, 74 * D, 0.95 + rand() * 0.12, 0));
          fp.applyMatrix4(M);
          parts.push({ key: "petal", geo: fp });
        }
        var eye = new THREE.SphereGeometry(0.022, 6, 5);
        eye.applyMatrix4(new THREE.Matrix4().makeTranslation(base.x, base.y, base.z));
        parts.push({ key: "yellow", geo: eye });
      }
    }
    return parts;
  }

  /* ============ حشوات التزيين ============ */
  function gypCluster(rand) {
    var parts = [], n = Math.round(16 * (LOD > 0.8 ? 1 : 0.65));
    var tips = [];
    for (var i = 0; i < n; i++) {
      var a = rand() * 6.283, r = 0.1 + rand() * 0.2, h = 0.08 + rand() * 0.26;
      var p = new THREE.Vector3(Math.cos(a) * r, h, Math.sin(a) * r);
      tips.push(p);
      var b = new THREE.SphereGeometry(0.028 + rand() * 0.014, 7, 6);
      b.applyMatrix4(new THREE.Matrix4().makeTranslation(p.x, p.y, p.z));
      parts.push({ key: "gyp", geo: b });
      var curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, -0.12, 0),
        new THREE.Vector3(p.x * 0.4, h * 0.4, p.z * 0.4),
        p
      ]);
      parts.push({ key: "stem", geo: new THREE.TubeGeometry(curve, 6, 0.007, 4, false) });
    }
    return parts;
  }
  function eucBranch(rand) {
    var parts = [], L = 1.15;
    var pts = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.06, L * 0.35, 0.05),
      new THREE.Vector3(-0.04, L * 0.7, 0.02),
      new THREE.Vector3(0.03, L, -0.02)
    ];
    var curve = new THREE.CatmullRomCurve3(pts);
    parts.push({ key: "stem", geo: new THREE.TubeGeometry(curve, 14, 0.012, 5, false) });
    var count = Math.round(11 * (LOD > 0.8 ? 1 : 0.7));
    for (var i = 0; i < count; i++) {
      var t = 0.12 + (i / count) * 0.86;
      var p = curve.getPoint(t);
      var tg = curve.getTangent(t).normalize();
      var side = new THREE.Vector3(Math.cos(i * 2.1), 0, Math.sin(i * 2.1));
      var dir = tg.clone().multiplyScalar(0.45).add(side.multiplyScalar(0.9)).normalize();
      var lf = petalGeometry({ len: 0.3, wid: 0.21, pw: 0.85, pe: 0.42, curl: 0.35, cup: 0.3, segU: 7, segV: 6 });
      tint(lf, 0.9 + rand() * 0.2);
      var q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      var sc = 0.8 + rand() * 0.4;
      lf.applyMatrix4(new THREE.Matrix4().compose(p, q, new THREE.Vector3(sc, sc, sc)));
      parts.push({ key: "euc", geo: lf });
    }
    return parts;
  }

  /* ============ التغليف: ورق متعدّد الطبقات بطيّات ============ */
  function revolved(fn, nTheta, nT, uRepeat) {
    var pos = [], uv = [], idx = [], i, j;
    for (i = 0; i <= nT; i++) {
      var t = i / nT;
      for (j = 0; j <= nTheta; j++) {
        var th = j / nTheta * Math.PI * 2;
        var p = fn(t, th);
        pos.push(p[0], p[1], p[2]);
        uv.push((j / nTheta) * (uRepeat || 3), t * 1.4);
      }
    }
    for (i = 0; i < nT; i++) {
      for (j = 0; j < nTheta; j++) {
        var a = i * (nTheta + 1) + j, b = a + 1, c = a + nTheta + 1, d = c + 1;
        idx.push(a, c, b, b, c, d);
      }
    }
    var g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  var NECK_FRAC = 0.24;
  /* أقصى اتساع وارتفاع لحافّة كل نوع تغليف — تُستعمل لمنع اختراق الورود للورق */
  var WRAP_FIT = {
    cone:   { rMul: 1.08, rise: 0.17 },
    ruffle: { rMul: 1.20, rise: 0.48 },
    round:  { rMul: 1.34, rise: 0.10 },
    square: { rMul: 1.52, rise: 0.40 }
  };
  function flare(t) { return Math.max(0, (t - NECK_FRAC) / (1 - NECK_FRAC)); }
  function prof(t, Rtop, neckR, expo) {
    return neckR + (Rtop - neckR) * Math.pow(flare(t), expo || 0.8);
  }
  /* طيّة حادّة تتكرّر n مرة حول المحيط */
  function fold(a, n, phase) {
    var x = Math.abs(Math.cos(n * (a + phase) * 0.5));
    return x * x * 0.85 + 0.15 * Math.cos(n * (a + phase))
      + 0.07 * Math.cos(2.3 * n * (a + phase) + 1.1);   /* كسرات أدقّ كورق المحلات */
  }
  function sheet(o) {
    var nT = Math.max(10, Math.round(18 * LOD));
    var nTh = Math.max(48, Math.round(96 * LOD));
    return revolved(function (t, a) {
      var f = flare(t);
      var crease = 1 + o.amp * (fold(a, o.n, o.phase) - 0.5) * Math.pow(f, 0.8);
      var rr = prof(t, o.Rtop, o.neckR, o.expo) * crease;
      var yy = o.neckY + (o.topY - o.neckY) * t
        + o.wave * Math.sin(o.n * (a + o.phase)) * f * f
        + (o.lift || 0) * Math.pow(f, 3);
      if (t > 0.86) {                       /* انثناء الحافّة للخارج */
        var e = (t - 0.86) / 0.14;
        rr += o.curlOut * e * e;
        yy += o.curlUp * e * e;
      }
      return [rr * Math.cos(a), yy, rr * Math.sin(a)];
    }, nTh, nT, 4);
  }
  function wrapGeometry(shape, R, topY, neckY, neckR) {
    var list = [], i;
    var base = { neckY: neckY, neckR: neckR, topY: topY, curlOut: 0.1, curlUp: 0.05, expo: 0.8, lift: 0 };
    function add(opts, shade) {
      var o = Object.assign({}, base, opts);
      var g = sheet(o);
      var c = new Float32Array(g.getAttribute("position").count * 3);
      for (i = 0; i < c.length; i++) c[i] = shade;
      g.setAttribute("color", new THREE.BufferAttribute(c, 3));
      list.push(g);
    }
    if (shape === "cone") {
      add({ Rtop: R * 1.08, topY: topY + 0.1, n: 9, amp: 0.16, phase: 0, wave: 0.12, curlOut: 0.14, curlUp: 0.08 }, 1.0);
      add({ Rtop: R * 0.96, topY: topY - 0.04, n: 11, amp: 0.15, phase: 0.42, wave: 0.1, curlOut: 0.1, curlUp: 0.05 }, 0.92);
      add({ Rtop: R * 0.8, topY: topY - 0.24, n: 7, amp: 0.1, phase: 0.9, wave: 0.07, curlOut: 0.05 }, 0.85);
    } else if (shape === "ruffle") {
      add({ Rtop: R * 1.2, topY: topY + 0.3, n: 11, amp: 0.2, phase: 0, wave: 0.2, curlOut: 0.16, curlUp: 0.1 }, 1.0);
      add({ Rtop: R * 1.02, topY: topY + 0.06, n: 9, amp: 0.19, phase: 0.33, wave: 0.17, curlOut: 0.13 }, 0.92);
      add({ Rtop: R * 0.84, topY: topY - 0.24, n: 7, amp: 0.17, phase: 0.75, wave: 0.13, curlOut: 0.1 }, 0.85);
    } else if (shape === "round") {
      add({ Rtop: R * 1.34, topY: topY - 0.04, n: 18, amp: 0.07, phase: 0, wave: 0.07, expo: 0.46, curlOut: 0.08, curlUp: 0.09 }, 1.0);
      add({ Rtop: R * 1.1, topY: topY - 0.16, n: 14, amp: 0.07, phase: 0.3, wave: 0.06, expo: 0.5 }, 0.93);
      add({ Rtop: R * 0.82, topY: topY - 0.3, n: 10, amp: 0.06, phase: 0.8, wave: 0.04, expo: 0.6 }, 0.86);
    } else { /* مربّع: لوحان من أربعة أركان مدبّبة */
      for (var s = 0; s < 2; s++) {
        var rot = s * Math.PI / 4;
        var Rs = R * (s ? 0.98 : 1.14);
        var shade = s ? 0.9 : 1.0;
        var g = revolved(function (t, a) {
          var v = ((a + rot) % (Math.PI / 2)) / (Math.PI / 2) * 2 - 1;   /* -1..1 داخل كل ربع */
          var edge = 1 / Math.cos(v * Math.PI / 4);
          var f2 = flare(t);
          /* كسرات طولية داخل كل ربع حتى لا يبدو اللوح مسطّحًا */
          var crease = 1 + 0.05 * Math.cos(6 * Math.PI * v) * Math.pow(f2, 0.9);
          var rr = prof(t, Rs * edge, neckR, 0.88) * crease;
          var yy = neckY + (topY + 0.02 + (s ? 0.26 : 0.36) * Math.abs(v) - neckY) * t
            + 0.03 * Math.sin(5 * Math.PI * v) * f2 * f2;
          return [rr * Math.cos(a), yy, rr * Math.sin(a)];
        }, Math.max(64, Math.round(120 * LOD)), Math.max(10, Math.round(16 * LOD)), 4);
        var c2 = new Float32Array(g.getAttribute("position").count * 3);
        for (i = 0; i < c2.length; i++) c2[i] = shade;
        g.setAttribute("color", new THREE.BufferAttribute(c2, 3));
        list.push(g);
      }
      add({ Rtop: R * 0.88, topY: topY - 0.1, n: 8, amp: 0.1, phase: 0.2, wave: 0.07, curlOut: 0.05 }, 0.88);
      add({ Rtop: R * 0.72, topY: topY - 0.32, n: 6, amp: 0.07, phase: 0.5, wave: 0.05, curlOut: 0.03 }, 0.8);
    }
    return list;
  }

  /* ============ فيونكة ساتان كبيرة ============ */
  function ribbonGeometry(neckY, neckR) {
    var list = [], y = neckY + 0.26, br = neckR + 0.05, zf = br + 0.02;
    var band = new THREE.TorusGeometry(br, 0.09, 12, 48);
    band.applyMatrix4(new THREE.Matrix4().makeRotationX(Math.PI / 2));
    band.applyMatrix4(new THREE.Matrix4().makeScale(1, 0.5, 1).setPosition(0, y, 0));
    list.push(band);

    var W = 0.225;
    function loop(sgn, lift, size, out) {
      var pts = [
        new THREE.Vector3(sgn * 0.03, y + 0.02, zf * 0.8),
        new THREE.Vector3(sgn * 0.34 * size, y + 0.18 * lift, zf + 0.15 * out),
        new THREE.Vector3(sgn * 0.58 * size, y + 0.07 * lift, zf + 0.05),
        new THREE.Vector3(sgn * 0.4 * size, y - 0.19 * lift, zf * 0.7),
        new THREE.Vector3(sgn * 0.05, y - 0.02, zf * 0.6)
      ];
      return ribbonStrip(pts, W * size, 0.9 * sgn, false);
    }
    list.push(loop(1, 1, 1.0, 1));
    list.push(loop(-1, 1, 1.0, 1));
    list.push(loop(1, 0.6, 0.72, -0.6));
    list.push(loop(-1, 0.6, 0.72, -0.6));

    function tail(sgn) {
      var pts = [
        new THREE.Vector3(sgn * 0.03, y - 0.03, zf * 0.9),
        new THREE.Vector3(sgn * 0.2, y - 0.3, zf + 0.06),
        new THREE.Vector3(sgn * 0.12, y - 0.58, zf - 0.02),
        new THREE.Vector3(sgn * 0.32, y - 0.84, zf + 0.08),
        new THREE.Vector3(sgn * 0.24, y - 1.02, zf)
      ];
      return ribbonStrip(pts, W * 0.95, 1.5 * sgn, false);
    }
    list.push(tail(1));
    list.push(tail(-1));

    var knot = new THREE.SphereGeometry(0.13, 14, 10);
    knot.applyMatrix4(new THREE.Matrix4().makeScale(1.05, 0.8, 0.75).setPosition(0, y + 0.01, zf * 0.95));
    list.push(knot);
    return list;
  }

  /* ============ بطاقة الإهداء ============ */
  function sprig(x, cx, cy, rot, sc, col) {
    x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(sc, sc);
    x.strokeStyle = col; x.lineWidth = 3; x.lineCap = "round";
    x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(34, -18, 76, -26); x.stroke();
    for (var i = 1; i <= 5; i++) {
      var t = i / 6, px = 76 * t + 8, py = -26 * t * t - 4;
      x.save(); x.translate(px, py); x.rotate(-0.5 - t * 0.5);
      x.fillStyle = col; x.globalAlpha = 0.75;
      x.beginPath(); x.ellipse(0, 0, 15 - i, 8, 0, 0, 6.3); x.fill();
      x.globalAlpha = 1; x.restore();
    }
    x.restore();
  }
  function cardCanvas(text, sign, hex, design, to) {
    var W = 640, H = 420, dsg = CARD_DESIGNS[design || 0] ? CARD_DESIGNS[design || 0].id : "classic";
    var c = canvas2d(W, H), x = c.getContext("2d");
    x.fillStyle = hex; x.fillRect(0, 0, W, H);
    var g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, "rgba(255,255,255,.55)");
    g.addColorStop(1, "rgba(180,150,140,.18)");
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    if (dsg === "classic") {
      x.strokeStyle = "rgba(170,130,120,.45)"; x.lineWidth = 6;
      x.strokeRect(26, 26, W - 52, H - 52);
      x.strokeStyle = "rgba(196,113,127,.5)"; x.lineWidth = 2;
      x.strokeRect(40, 40, W - 80, H - 80);
      x.fillStyle = "rgba(205,130,150,.5)";
      for (var p = 0; p < 5; p++) {
        var a = p * Math.PI * 2 / 5;
        x.beginPath();
        x.ellipse(96 + Math.cos(a) * 20, 96 + Math.sin(a) * 20, 17, 11, a, 0, 6.3);
        x.fill();
      }
    } else if (dsg === "romantic") {
      var rg = x.createRadialGradient(W / 2, H * 0.42, 20, W / 2, H * 0.42, W * 0.62);
      rg.addColorStop(0, "rgba(255,255,255,.55)");
      rg.addColorStop(1, "rgba(214,140,156,.22)");
      x.fillStyle = rg; x.fillRect(0, 0, W, H);
      x.strokeStyle = "rgba(196,113,127,.55)"; x.lineWidth = 2;
      x.beginPath();
      if (x.roundRect) x.roundRect(34, 34, W - 68, H - 68, 26);
      else x.rect(34, 34, W - 68, H - 68);
      x.stroke();
      x.fillStyle = "rgba(196,113,127,.45)";                 /* قلب صغير */
      x.save(); x.translate(W / 2, 92); x.scale(1, 1);
      x.beginPath(); x.moveTo(0, 16);
      x.bezierCurveTo(-26, -6, -14, -26, 0, -12);
      x.bezierCurveTo(14, -26, 26, -6, 0, 16);
      x.fill(); x.restore();
    } else if (dsg === "minimal") {
      x.strokeStyle = "rgba(150,120,112,.4)"; x.lineWidth = 1.6;
      x.strokeRect(44, 44, W - 88, H - 88);
      x.fillStyle = "rgba(150,120,112,.5)";
      x.fillRect(W / 2 - 34, 92, 68, 1.6);
    } else {
      sprig(x, 58, 96, -0.22, 1.05, "rgba(130,160,118,.75)");
      sprig(x, W - 58, H - 86, Math.PI - 0.22, 1.05, "rgba(130,160,118,.7)");
      sprig(x, 70, 150, 0.35, 0.72, "rgba(205,140,158,.6)");
      x.strokeStyle = "rgba(170,140,130,.35)"; x.lineWidth = 1.5;
      x.strokeRect(36, 36, W - 72, H - 72);
    }
    x.direction = "rtl";
    x.textAlign = "center";
    x.fillStyle = "#4a352f";
    var body = (text || "").toString().slice(0, 60);
    var size = body.length > 34 ? 42 : body.length > 20 ? 52 : 62;
    x.font = "600 " + size + 'px "Reem Kufi","Tajawal",sans-serif';
    var words = body.split(/\s+/), lines = [], cur = "";
    for (var i = 0; i < words.length; i++) {
      var trial = cur ? cur + " " + words[i] : words[i];
      if (x.measureText(trial).width > W - 140 && cur) { lines.push(cur); cur = words[i]; }
      else cur = trial;
    }
    if (cur) lines.push(cur);
    lines = lines.slice(0, 3);
    var head = (to || "").toString().slice(0, 28);
    if (head) {
      x.font = '400 30px "Tajawal",sans-serif';
      x.fillStyle = "#9a7f72";
      x.fillText(tr("reveal.cardTo", { name: head }), W / 2, 148);
    }
    var startY = H / 2 - (lines.length - 1) * size * 0.65 - (sign ? 18 : 0) + (head ? 24 : 0);
    for (i = 0; i < lines.length; i++) x.fillText(lines[i], W / 2, startY + i * size * 1.3);
    if (sign) {
      x.font = '400 38px "Tajawal",sans-serif';
      x.fillStyle = "#8d7a71";
      x.fillText(String(sign).slice(0, 28), W / 2, H - 86);
    }
    return c;
  }
  function cardGeometry(neckY, neckR) {
    var list = [];
    var w = 1.0, h = 0.66;
    var segX = 14, segY = 8, pos = [], uv = [], idx = [], i, j;
    for (i = 0; i <= segY; i++) {
      for (j = 0; j <= segX; j++) {
        var u = j / segX, v = i / segY;
        var bend = Math.sin(u * Math.PI) * 0.05;          /* انحناء طبيعي خفيف */
        pos.push((u - 0.5) * w, (0.5 - v) * h, bend + Math.sin(v * Math.PI) * 0.012);
        uv.push(u, 1 - v);
      }
    }
    for (i = 0; i < segY; i++) {
      for (j = 0; j < segX; j++) {
        var a = i * (segX + 1) + j, b = a + 1, c2 = a + segX + 1, d = c2 + 1;
        idx.push(a, c2, b, b, c2, d);
      }
    }
    var g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    var m = new THREE.Matrix4().makeRotationY(-0.34);
    m.premultiply(new THREE.Matrix4().makeRotationZ(0.1));
    m.setPosition(0.44, neckY + 0.06, neckR + 0.62);
    g.applyMatrix4(m);
    list.push({ key: "card", geo: g });
    var tie = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.05, neckY + 0.3, neckR + 0.2),
      new THREE.Vector3(0.28, neckY + 0.3, neckR + 0.45),
      new THREE.Vector3(0.44, neckY + 0.29, neckR + 0.6)
    ]);
    list.push({ key: "stem", geo: new THREE.TubeGeometry(tie, 10, 0.009, 4, false) });
    return list;
  }

  function refreshCard() {
    if (!TEX.card) return;
    var cv = cardCanvas(state.card.text, state.card.sign,
      CARD_COLORS[state.card.color].hex, state.card.design, state.card.to);
    TEX.card.dispose();
    var t = makeTexture(cv);
    TEX.card = t;
    if (materials.card) { materials.card.map = t; materials.card.needsUpdate = true; }
    dirty = true;
  }

  /* ============ المشهد ============ */
  var renderer, scene, camera, bouquetGroup, dirty = true, auto = false, lightMode = false;
  var cam = { az: -0.38, pol: 1.26, dist: 7.0, target: new THREE.Vector3(0, -0.2, 0), minD: 2.2, maxD: 16 };
  var materials = {}, keyLight = null;
  var pickList = [], pickMeshes = [], selIndex = -1, selRing = null;
  var raycaster = null, pickMat = null;

  function lighten(hex, amt) {
    var c = new THREE.Color(hex);
    c.lerp(new THREE.Color("#ffffff"), amt);
    return "#" + c.getHexString();
  }

  function studioEnv() {
    var c = canvas2d(512, 256), x = c.getContext("2d");
    var g = x.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, "#fffdfb");
    g.addColorStop(0.45, "#f7e9df");
    g.addColorStop(0.62, "#eddcd0");
    g.addColorStop(1, "#b9a79c");
    x.fillStyle = g; x.fillRect(0, 0, 512, 256);
    function blob(cx, cy, rx, ry, a) {
      var rg = x.createRadialGradient(cx, cy, 0, cx, cy, rx);
      rg.addColorStop(0, "rgba(255,255,255," + a + ")");
      rg.addColorStop(1, "rgba(255,255,255,0)");
      x.save(); x.translate(cx, cy); x.scale(1, ry / rx); x.translate(-cx, -cy);
      x.fillStyle = rg; x.beginPath(); x.arc(cx, cy, rx, 0, 6.3); x.fill(); x.restore();
    }
    blob(150, 50, 120, 70, 1);      /* إضاءة مفتاحية */
    blob(380, 90, 90, 60, 0.55);    /* إضاءة جانبية */
    blob(290, 200, 140, 60, 0.25);  /* انعكاس أرضي */
    var t = new THREE.CanvasTexture(c);
    t.mapping = THREE.EquirectangularReflectionMapping;
    if ("colorSpace" in t && THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    else if ("encoding" in t && THREE.sRGBEncoding) t.encoding = THREE.sRGBEncoding;
    return t;
  }

  /* إغناء لون البتلة: تشبّع أعلى وعمق أكبر، والأبيض يميل إلى العاجي الطبيعي */
  function enrich(hex) {
    var c = new THREE.Color(hex), hsl = {};
    c.getHSL(hsl);
    var h = hsl.h, s = hsl.s, l = hsl.l;
    if (s < 0.14) { h = 0.095; s = Math.max(s, 0.11); l = Math.min(l, 0.93) - 0.02; }
    else { s = Math.min(1, s * 1.06 + 0.015); l = l > 0.82 ? l - 0.03 : l * 0.975; }
    c.setHSL(h, s, Math.max(0.04, l));
    return c;
  }

  function makeMat(key, hex) {
    var o = { vertexColors: true, side: THREE.DoubleSide };
    var m;
    if (key.indexOf("petal") === 0) {
      m = new THREE.MeshPhysicalMaterial(Object.assign(o, {
        color: enrich(hex), map: TEX.petal, normalMap: TEX.petalNormal,
        roughness: 0.72, metalness: 0, envMapIntensity: 0.14
      }));
      m.normalScale = new THREE.Vector2(0.62, 0.62);
      if ("sheen" in m) { m.sheen = 0.34; m.sheenRoughness = 0.46; m.sheenColor = new THREE.Color(lighten(hex, 0.3)); }
      if ("clearcoat" in m) { m.clearcoat = 0.0; m.clearcoatRoughness = 0.6; }
      if ("specularIntensity" in m) m.specularIntensity = 0.16;
      /* توهّج داخلي خفيف يحاكي نفاذ الضوء في البتلة بدل البريق السطحي */
      m.emissive = enrich(hex); m.emissiveIntensity = 0.028;
    } else if (key === "leaf" || key === "euc") {
      m = new THREE.MeshPhysicalMaterial(Object.assign(o, {
        color: new THREE.Color(hex), map: TEX.leaf, normalMap: TEX.leafNormal,
        roughness: 0.74, envMapIntensity: 0.26
      }));
      m.normalScale = new THREE.Vector2(0.55, 0.55);
      if ("sheen" in m) { m.sheen = 0.42; m.sheenRoughness = 0.65; m.sheenColor = new THREE.Color("#e3ebd6"); }
    } else if (key === "wrap") {
      m = new THREE.MeshPhysicalMaterial(Object.assign(o, {
        color: new THREE.Color(hex), map: TEX.paper, normalMap: TEX.paperNormal,
        roughness: 0.9, envMapIntensity: 0.16
      }));
      m.normalScale = new THREE.Vector2(0.35, 0.35);
      if ("sheen" in m) { m.sheen = 0.3; m.sheenRoughness = 0.8; m.sheenColor = new THREE.Color(lighten(hex, 0.3)); }
    } else if (key === "ribbon") {
      m = new THREE.MeshPhysicalMaterial(Object.assign(o, {
        color: new THREE.Color(hex), map: TEX.satin,
        roughness: 0.3, metalness: 0.04, envMapIntensity: 0.38
      }));
      if ("sheen" in m) { m.sheen = 0.75; m.sheenRoughness = 0.3; m.sheenColor = new THREE.Color(lighten(hex, 0.5)); }
      if ("clearcoat" in m) { m.clearcoat = 0.12; m.clearcoatRoughness = 0.38; }
    } else if (key.indexOf("glb_") === 0 && glbMats[key]) {
      m = glbMats[key];                       /* خامة النموذج كما جاءت في الملف */
      if (m.side !== undefined) m.side = THREE.DoubleSide;
    } else if (key === "card") {
      m = new THREE.MeshStandardMaterial(Object.assign(o, {
        color: new THREE.Color("#ffffff"), map: TEX.card, roughness: 0.78, envMapIntensity: 0.3
      }));
    } else if (key === "disc") {
      m = new THREE.MeshStandardMaterial(Object.assign(o, {
        color: new THREE.Color("#ffffff"), map: TEX.disc, roughness: 0.85, envMapIntensity: 0.22
      }));
    } else {
      m = new THREE.MeshPhysicalMaterial(Object.assign(o, {
        color: new THREE.Color(hex), roughness: key === "gyp" ? 0.55 : 0.68, envMapIntensity: 0.3
      }));
      if (key === "gyp" && "sheen" in m) { m.sheen = 0.8; m.sheenColor = new THREE.Color("#ffffff"); }
    }
    return m;
  }

  function setupScene() {
    var canvas = el("view");
    lightMode = window.matchMedia && window.matchMedia("(max-width: 760px)").matches;
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(Math.min(lightMode ? 1.7 : 2, window.devicePixelRatio || 1));
    if ("outputColorSpace" in renderer && THREE.SRGBColorSpace) renderer.outputColorSpace = THREE.SRGBColorSpace;
    else if ("outputEncoding" in renderer && THREE.sRGBEncoding) renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.94;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);

    buildTextures();
    try {
      var pm = new THREE.PMREMGenerator(renderer);
      pm.compileEquirectangularShader();
      scene.environment = pm.fromEquirectangular(studioEnv()).texture;
    } catch (e) { /* بلا بيئة انعكاس: المشهد يبقى سليمًا */ }

    scene.add(new THREE.HemisphereLight(0xfff7f0, 0xd9ccc4, 0.2));
    var key = new THREE.DirectionalLight(0xfff2e4, 1.42);
    key.position.set(3.2, 6.0, 4.6);
    key.castShadow = !lightMode;
    key.shadow.mapSize.set(lightMode ? 1024 : 2048, lightMode ? 1024 : 2048);
    key.shadow.camera.near = 1; key.shadow.camera.far = 22;
    key.shadow.camera.left = -4.6; key.shadow.camera.right = 4.6;
    key.shadow.camera.top = 5.0; key.shadow.camera.bottom = -5.0;
    key.shadow.bias = -0.0014; key.shadow.radius = 3;
    keyLight = key;
    scene.add(key);
    var fill = new THREE.DirectionalLight(0xe8eeff, 0.24);
    fill.position.set(-4.6, 1.8, 3.4);
    scene.add(fill);
    var rim = new THREE.DirectionalLight(0xfff2e0, 0.4);
    rim.position.set(-1.2, 3.0, -4.8);
    scene.add(rim);

    bouquetGroup = new THREE.Group();
    scene.add(bouquetGroup);

    attachControls(canvas);
    resize();
    if (window.ResizeObserver) new ResizeObserver(resize).observe(el("stage"));
    else window.addEventListener("resize", resize);
    animate();
  }

  function resize() {
    if (!renderer) return;
    var stage = el("stage"), w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    dirty = true;
  }
  function updateCamera() {
    var sp = new THREE.Vector3(
      cam.dist * Math.sin(cam.pol) * Math.sin(cam.az),
      cam.dist * Math.cos(cam.pol),
      cam.dist * Math.sin(cam.pol) * Math.cos(cam.az)
    );
    camera.position.copy(cam.target).add(sp);
    camera.lookAt(cam.target);
  }
  function animate() {
    requestAnimationFrame(animate);
    if (revealT) stepReveal();
    if (auto) { cam.az += 0.0035; dirty = true; }
    if (!dirty) return;
    dirty = false;
    updateCamera();
    renderer.render(scene, camera);
  }
  function attachControls(canvas) {
    var ptrs = {}, lastDist = 0, downAt = null, moved = 0;
    canvas.addEventListener("pointerdown", function (e) {
      canvas.setPointerCapture(e.pointerId);
      ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
      downAt = { x: e.clientX, y: e.clientY };
      moved = 0;
    });
    canvas.addEventListener("pointermove", function (e) {
      var p = ptrs[e.pointerId];
      if (!p) return;
      var ids = Object.keys(ptrs);
      if (ids.length >= 2) {
        ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
        var a = ptrs[ids[0]], b = ptrs[ids[1]];
        var d = Math.hypot(a.x - b.x, a.y - b.y);
        if (lastDist) { cam.dist = Math.min(cam.maxD, Math.max(cam.minD, cam.dist * lastDist / d)); dirty = true; }
        lastDist = d;
        return;
      }
      var dx = e.clientX - p.x, dy = e.clientY - p.y;
      ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
      moved += Math.abs(dx) + Math.abs(dy);
      cam.az -= dx * 0.0075;
      cam.pol = Math.min(2.05, Math.max(0.35, cam.pol - dy * 0.0065));
      auto = false; setAutoBtn();
      dirty = true;
    });
    function up(e) {
      delete ptrs[e.pointerId];
      if (Object.keys(ptrs).length < 2) lastDist = 0;
      if (downAt && moved < 7 && e.type === "pointerup") pickAt(e.clientX, e.clientY);
      downAt = null;
    }
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    canvas.addEventListener("wheel", function (e) {
      e.preventDefault();
      cam.dist = Math.min(cam.maxD, Math.max(cam.minD, cam.dist * (1 + e.deltaY * 0.0013)));
      dirty = true;
    }, { passive: false });
    canvas.tabIndex = 0;
    canvas.addEventListener("keydown", function (e) {
      var k = e.key, step = 0.12;
      if (k === "ArrowLeft") cam.az += step;
      else if (k === "ArrowRight") cam.az -= step;
      else if (k === "ArrowUp") cam.pol = Math.max(0.35, cam.pol - step * 0.6);
      else if (k === "ArrowDown") cam.pol = Math.min(2.05, cam.pol + step * 0.6);
      else if (k === "+" || k === "=") cam.dist = Math.max(cam.minD, cam.dist * 0.9);
      else if (k === "-" || k === "_") cam.dist = Math.min(cam.maxD, cam.dist * 1.1);
      else return;
      e.preventDefault();
      dirty = true;
    });
  }

  /* ============ تركيب الباقة ============ */
  function clearBouquet() {
    for (var i = bouquetGroup.children.length - 1; i >= 0; i--) {
      var m = bouquetGroup.children[i];
      if (m.geometry) m.geometry.dispose();
      bouquetGroup.remove(m);
    }
  }

  var fitDist = 6;
  function rebuild() {
    if (!renderer) return;
    clearBouquet();
    var buckets = {}, matDefs = {}, i, k;
    function push(key, geo) { (buckets[key] = buckets[key] || []).push(geo); }
    function need(key, hex) { if (!matDefs[key]) matDefs[key] = hex; }

    var total = totalFlowers();
    LOD = total <= 10 ? 1 : total <= 20 ? 0.86 : total <= 32 ? 0.72 : 0.58;
    if (lightMode) LOD *= 0.82;

    /* توزيع بالتناوب بين المجموعات ليمتزج اللون والنوع كما ينسّق بائع الورد */
    var items = [], queues = state.groups.map(function (g, ix) { return { g: g, i: ix, left: g.count }; });
    var remaining = total;
    while (remaining > 0) {
      for (i = 0; i < queues.length; i++) {
        if (queues[i].left > 0) { items.push(queues[i]); queues[i].left--; remaining--; }
      }
    }
    var n = items.length;

    var PHI = 80 * Math.PI / 180, K1 = 1 - Math.cos(PHI);
    var Rd = n ? 0.34 + 0.36 * Math.sqrt(n) : 0.55;
    var yc = -0.1, neckY = -1.68, neckR = 0.18;
    var up = new THREE.Vector3(0, 1, 0);
    var center = new THREE.Vector3(0, yc, 0);
    var N = new THREE.Vector3(0, neckY + 0.06, 0);
    var maxH = Rd * 0.6;
    pickList = [];

    /* شكل الباقة: يحدّد موضع كل زهرة واتجاهها */
    function layout(k, rand) {
      var t = n === 1 ? 0 : (k + 0.5) / n;
      var th = k * 2.39996;
      var shape = state.shape, P, axis, phi, dir;
      if (shape === "heart") {
        /* قلب واضح: أغلب الورود على محيط القلب ليبرز الشكل، والباقي يملأ الداخل */
        var onEdge = t > 0.46;
        var r = onEdge ? (0.9 + rand() * 0.12)
                       : (0.3 + Math.pow(t / 0.42, 0.7) * 0.42);
        var a = th;
        var hx = 16 * Math.pow(Math.sin(a), 3);
        var hy = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a);
        var sc2 = Rd / 18.5;                       /* قلب مجمّع يجلس فوق الورق مباشرة */
        var px = hx * sc2 * r;
        var py = hy * sc2 * r + Rd * 0.92;
        var pz = (1 - r * r) * Rd * 0.3 + (rand() - 0.5) * Rd * 0.5;   /* سماكة تمنع الشكل المسطّح من الجانب */
        P = new THREE.Vector3(px, yc + py, pz);
        axis = new THREE.Vector3(px * 0.42, Math.max(0.25, py * 0.34), pz + Rd * 0.78).normalize();
      } else if (shape === "tall") {
        phi = Math.acos(Math.max(-1, Math.min(1, 1 - (1 - Math.cos(92 * Math.PI / 180)) * t)));
        phi = Math.max(0, phi + (rand() - 0.5) * 0.1);
        dir = new THREE.Vector3(Math.sin(phi) * Math.cos(th) * 0.68, Math.cos(phi) * 1.5 + 0.12,
          Math.sin(phi) * Math.sin(th) * 0.68);
        P = center.clone().add(dir.multiplyScalar(Rd * (0.95 + rand() * 0.12)));
        axis = P.clone().sub(center).normalize().add(up.clone().multiplyScalar(0.2)).normalize();
      } else if (shape === "free") {
        var arm = t > 0.78;
        if (arm) {
          var s = (t - 0.78) / 0.22;
          var ad = new THREE.Vector3(-0.78 - s * 0.14, 0.12 - s * 0.52, 0.62 - s * 0.08).normalize();
          P = center.clone().add(ad.multiplyScalar(Rd * (0.95 + s * 0.72)));
          P.x += (rand() - 0.5) * Rd * 0.22;
          P.z += (rand() - 0.5) * Rd * 0.22;
          axis = ad.clone().add(up.clone().multiplyScalar(0.35 - s * 0.3)).normalize();
        } else {
          var bias = 0.72 + 0.5 * (0.5 + 0.5 * Math.cos(th - 1.2));
          phi = Math.acos(Math.max(-1, Math.min(1, 1 - (1 - Math.cos(PHI * bias)) * (t / 0.78))));
          phi = Math.max(0, phi + (rand() - 0.5) * 0.14);
          dir = new THREE.Vector3(Math.sin(phi) * Math.cos(th), Math.cos(phi), Math.sin(phi) * Math.sin(th)).normalize();
          P = center.clone().add(dir.clone().multiplyScalar(Rd * (0.9 + rand() * 0.2)));
          axis = dir.clone().add(up.clone().multiplyScalar(0.12)).normalize();
        }
      } else {
        phi = Math.acos(Math.max(-1, Math.min(1, 1 - K1 * t)));
        phi = Math.max(0, phi + (rand() - 0.5) * 0.12);
        dir = new THREE.Vector3(Math.sin(phi) * Math.cos(th), Math.cos(phi), Math.sin(phi) * Math.sin(th)).normalize();
        var rr0 = Rd * (0.93 + rand() * 0.14) * (1 + 0.06 * Math.cos(phi));
        P = center.clone().add(dir.clone().multiplyScalar(rr0));
        axis = dir.clone().add(up.clone().multiplyScalar(0.1)).normalize();
      }
      return { P: P, axis: axis };
    }

    function place(geo, P, axis, sc, spin) {
      var q = new THREE.Quaternion().setFromUnitVectors(up, axis);
      var M = new THREE.Matrix4().compose(P, q, new THREE.Vector3(sc, sc, sc));
      if (spin) M.multiply(new THREE.Matrix4().makeRotationY(spin));
      geo.applyMatrix4(M);
      return geo;
    }
    function stemTo(P, axis, sc, radius, innerR) {
      var p0 = P.clone().add(axis.clone().multiplyScalar(-0.42 * sc));
      var p1 = p0.clone().lerp(N, 0.4); p1.x *= 0.72; p1.z *= 0.72;
      var p2 = p0.clone().lerp(N, 0.76); p2.x *= 0.24; p2.z *= 0.24;
      if (innerR) {                      /* اسحب الساق إلى داخل مخروط الورق */
        [p1, p2].forEach(function (pt) {
          var rr = Math.hypot(pt.x, pt.z), cap = innerR(pt.y);
          if (rr > cap && rr > 1e-4) { var s2 = cap / rr; pt.x *= s2; pt.z *= s2; }
        });
      }
      return new THREE.TubeGeometry(new THREE.CatmullRomCurve3([p0, p1, p2, N]),
        Math.max(8, Math.round(14 * LOD)), radius * sc, 5, false);
    }

    /* ===== المرحلة ١: مواقع الورود (قبل بناء أي هندسة) ===== */
    var slots = [];
    for (k = 0; k < n; k++) {
      var it0 = items[k], g0 = it0.g, def0 = FLOWERS[g0.type];
      var rnd = rng(g0.id * 7919 + k * 104729 + 13);
      var lay0 = layout(k, rnd);
      var P0 = lay0.P, ax0 = lay0.axis;
      var sc0 = def0.mul * (0.9 + rnd() * 0.18) * (state.shape === "heart" ? 0.95 : 1);
      var tw0 = state.tweaks[k];
      if (tw0) {
        if (tw0.az) {
          var ca0 = Math.cos(tw0.az), sa0 = Math.sin(tw0.az);
          P0.set(P0.x * ca0 - P0.z * sa0, P0.y, P0.x * sa0 + P0.z * ca0);
          ax0.set(ax0.x * ca0 - ax0.z * sa0, ax0.y, ax0.x * sa0 + ax0.z * ca0).normalize();
        }
        if (tw0.r) {
          var hl0 = Math.hypot(P0.x, P0.z) || 1;
          P0.x += (P0.x / hl0) * tw0.r;
          P0.z += (P0.z / hl0) * tw0.r;
        }
        if (tw0.h) P0.y += tw0.h;
        if (tw0.s) sc0 *= tw0.s;
      }
      maxH = Math.max(maxH, Math.hypot(P0.x, P0.z));
      slots.push({ k: k, it: it0, g: g0, def: def0, rand: rnd, P: P0, axis: ax0, sc: sc0 });
    }

    /* ===== إطار التغليف: يُحسب قبل بناء الورود حتى تُضبط عليه ===== */
    /* ياقة الورق أوسع قليلًا من كتلة الورود لتظهر محيطة بها لا مخترقة لها */
    var Rw = (state.shape === "dome" ? Rd : Math.max(Rd * 0.62, maxH * 0.80)) * 1.10;
    Rw = Math.min(Rw, Rd * 1.32);
    var rimY = yc + (state.shape === "tall" ? Rd * 0.1 : Rd * Math.cos(PHI));
    var FIT = WRAP_FIT[state.wrap] || WRAP_FIT.cone;

    var scAvg = 0;
    for (i = 0; i < slots.length; i++) scAvg += slots[i].sc;
    scAvg = slots.length ? scAvg / slots.length : 1;
    /* حافّة عالية ثابتة: كل زهرة تحتها تُرفع فوقها، فلا اختراق ولا ورق منهار */
    var topY = Math.max(rimY + 0.1, neckY + 1.25);
    /* الباقات الصغيرة تأخذ تغليفًا أقصر حتى لا يبتلع الورق الورود */
    topY = Math.min(topY, neckY + 0.95 + 0.5 * Rd);
    Rw = Math.min(Rw, (topY - neckY) / 1.02);            /* مخروط حقيقي لا صحن مسطّح */
    var paperTop = topY + FIT.rise;

    /* ارتفاع سطح الورق عند نصف قطر معيّن */
    function paperYAt(r) {
      var Rt = Rw * Math.min(FIT.rMul, 1.05);
      if (r >= Rt) return paperTop;
      if (r <= neckR) return neckY;
      var f = Math.pow((r - neckR) / (Rt - neckR), 1 / 0.8);
      return neckY + (paperTop - neckY) * (NECK_FRAC + (1 - NECK_FRAC) * f);
    }
    /* نصف قطر التجويف الداخلي عند ارتفاع معيّن — لإبقاء السيقان داخل الورق */
    function innerRAt(y) {
      var t = (y - neckY) / Math.max(0.001, topY - neckY);
      t = Math.max(0, Math.min(1, t));
      return prof(t, Rw * 0.74, neckR, 0.8);
    }

    /* رفع أي زهرة تقع تحت سطح الورق (يشمل تعديلات المستخدم والأشكال غير المتماثلة) */
    function liftAbovePaper(P, sc, extra, bloom) {
      var R = (bloom === undefined ? 0.5 : bloom) * sc;      /* نصف قطر كتلة البتلات */
      var r = Math.hypot(P.x, P.z);
      /* يُقاس سطح الورق عند أبعد نقطة تصلها البتلات، ثم يُضاف خلوص بمقدار جزء من الكتلة */
      var need = paperYAt(r + 0.5 * R) + (extra === undefined ? 0.04 : extra) + 0.26 * R;
      if (P.y < need) P.y = need;
      return P;
    }
    /* لا تسبح زهرة بعيدًا خارج فم الورق: تُسحب أفقيًا ثم تُرفع فوق السطح */
    var rMax = Rw * (state.shape === "heart" ? 1.3 : 1.16);
    for (i = 0; i < slots.length; i++) {
      var Pi = slots[i].P, ri = Math.hypot(Pi.x, Pi.z);
      if (ri > rMax && ri > 1e-4) {
        var k2 = (rMax + (ri - rMax) * 0.22) / ri;
        Pi.x *= k2; Pi.z *= k2;
      }
      liftAbovePaper(Pi, slots[i].sc, undefined, bloomRadius(slots[i].g.type));
    }


    /* ===== المرحلة ٢: بناء هندسة كل زهرة ===== */
    for (k = 0; k < n; k++) {
      var sl = slots[k], g = sl.g, def = sl.def, rand = sl.rand;
      var P = sl.P, axis = sl.axis, sc = sl.sc;
      pickList.push({ k: k, P: P.clone(), axis: axis.clone(), sc: sc, type: g.type,
        label: def.label, hex: g.hex, cname: g.cname });

      var ao = 0.75 + 0.25 * Math.min(1, Math.max(0, (P.y - yc) / Math.max(0.3, Rd) * 0.55 + 0.6));
      var jitter = 0.96 + rand() * 0.09;
      var warm = (rand() - 0.5) * 0.055;   /* تنوّع طبيعي بين زهرة وأخرى */

      var parts = buildFlower(g.type, rand);
      for (var pi = 0; pi < parts.length; pi++) {
        var part = parts[pi];
        var geo = place(part.geo, P, axis, sc, rand() * Math.PI * 2);
        var key = part.key;
        if (key === "petal" || key === "lip") {
          tint(geo, ao * jitter, warm);
          var mk = "petal_" + g.id + "_" + g.hex.replace("#", "") + (key === "lip" ? "_lip" : "");
          need(mk, key === "lip" ? lighten(g.hex, 0.45) : g.hex);
          push(mk, geo);
        } else if (key === "leaf") {
          need("leaf", LEAF_HEX); tint(geo, ao); push("leaf", geo);
        } else if (key === "yellow") {
          need("yellow", "#e8bf57"); push("yellow", geo);
        } else if (key.indexOf("glb_") === 0) {
          need(key, "#ffffff"); push(key, geo);
        } else if (key === "disc") {
          need("disc", "#ffffff"); push("disc", geo);
        } else if (key === "stem") {
          need("stem", STEM_HEX); push("stem", geo);
        } else {
          need("dark", "#4a3240"); push("dark", geo);
        }
      }
      need("stem", STEM_HEX);
      push("stem", stemTo(P, axis, sc, 0.021, innerRAt));
    }

    /* ---- حشوات: جيبسوفيلا، أوكالبتوس، أوراق ---- */
    function dirAt(phiDeg, index, spread) {
      var ph = (phiDeg + (spread || 0)) * Math.PI / 180;
      var an = index * 2.39996 + 1.1;
      return new THREE.Vector3(Math.sin(ph) * Math.cos(an), Math.cos(ph), Math.sin(ph) * Math.sin(an)).normalize();
    }
    if (n > 0 && state.decor.gyp) {
      var gn = Math.max(5, Math.min(18, Math.round(n * (n > 30 ? 0.45 : 0.72))));
      for (k = 0; k < gn; k++) {
        var gr = rng(9100 + k * 3313);
        var gd = dirAt(18 + gr() * 68, k, 0);
        var gp = liftAbovePaper(center.clone().add(gd.clone().multiplyScalar(Rd * (1.0 + gr() * 0.22))), 0.5, 0.02, 0.8);
        var cl = gypCluster(gr);
        for (i = 0; i < cl.length; i++) {
          var cg = place(cl[i].geo, gp, gd.clone().add(up.clone().multiplyScalar(0.25)).normalize(), 0.85 + gr() * 0.3, gr() * 6.28);
          if (cl[i].key === "gyp") { need("gyp", GYP_HEX); push("gyp", cg); }
          else { need("stem", STEM_HEX); push("stem", cg); }
        }
      }
    }
    if (n > 0 && state.decor.euc) {
      var en = Math.max(4, Math.min(11, Math.round(n * (n > 30 ? 0.22 : 0.3))));
      for (k = 0; k < en; k++) {
        var er = rng(4400 + k * 6151);
        var ed = dirAt(74 + er() * 22, k + 3, 0);
        var ep = liftAbovePaper(center.clone().add(ed.clone().multiplyScalar(Rd * (0.82 + er() * 0.1))), 0.45, 0.0, 1.3);
        var br = eucBranch(er);
        for (i = 0; i < br.length; i++) {
          var bg = place(br[i].geo, ep, ed.clone().add(up.clone().multiplyScalar(0.18)).normalize(), 0.85 + er() * 0.35, er() * 6.28);
          if (br[i].key === "euc") { need("euc", EUC_HEX); push("euc", bg); }
          else { need("stem", STEM_HEX); push("stem", bg); }
        }
      }
    }
    if (n > 0 && state.decor.leaves) {
      var ln = Math.max(5, Math.min(16, Math.round(n * 0.4)));
      for (k = 0; k < ln; k++) {
        var lr = rng(5000 + k * 7717);
        var ld = dirAt(78 + lr() * 20, k + 7, 0);
        var lp = liftAbovePaper(center.clone().add(ld.clone().multiplyScalar(Rd * (0.76 + lr() * 0.12))), 0.4, -0.02, 1.0);
        var lg = petalGeometry({ len: 0.8, wid: 0.21, pw: 0.52, pe: 0.72, curl: 1.0, cup: 0.5, ruffle: 0.05, segU: 11, segV: 7 });
        tint(lg, 0.88 + lr() * 0.2);
        place(lg, lp, ld.clone().add(new THREE.Vector3(0, -0.2, 0)).normalize(), 0.8 + lr() * 0.3, lr() * 6.28);
        need("leaf", LEAF_HEX);
        push("leaf", lg);
      }
    }

    /* ---- التغليف ---- */
    var wc = WRAP_COLORS[state.wrapColor];
    var wgs = wrapGeometry(state.wrap, Rw, topY, neckY, neckR);
    need("wrap", wc.hex);
    for (k = 0; k < wgs.length; k++) push("wrap", wgs[k]);

    /* ---- الشريط ---- */
    var rc = RIBBON_COLORS[state.ribbonColor];
    var rgs = ribbonGeometry(neckY, neckR);
    need("ribbon", rc.hex);
    for (k = 0; k < rgs.length; k++) push("ribbon", rgs[k]);

    /* ---- بطاقة الإهداء ---- */
    if (state.card.on) {
      var cg = cardGeometry(neckY, neckR);
      for (k = 0; k < cg.length; k++) {
        if (cg[k].key === "card") { need("card", "#ffffff"); push("card", cg[k].geo); }
        else { need("stem", STEM_HEX); push("stem", cg[k].geo); }
      }
    }

    /* ---- الشبكات ---- */
    Object.keys(buckets).forEach(function (key) {
      var hex = matDefs[key];
      if (!materials[key]) materials[key] = makeMat(key, hex);
      var m = materials[key];
      if (key.indexOf("glb_") !== 0) m.color.set(key.indexOf("petal") === 0 ? enrich(hex) : new THREE.Color(hex));
      if (key.indexOf("petal") === 0 && m.emissive) m.emissive.set(enrich(hex));
      if (key === "wrap") {
        m.transparent = !!wc.clear;
        m.opacity = wc.clear ? 0.55 : 1;
        m.depthWrite = !wc.clear;
      }
      if (key === "ribbon" && m.sheenColor) m.sheenColor.set(lighten(hex, 0.5));
      if (key.indexOf("petal") === 0 && m.sheenColor) m.sheenColor.set(lighten(hex, 0.3));
      if (key === "wrap" && m.sheenColor) m.sheenColor.set(lighten(hex, 0.3));
      var mesh = new THREE.Mesh(mergeGeos(buckets[key]), m);
      mesh.castShadow = key !== "wrap";
      mesh.receiveShadow = true;
      bouquetGroup.add(mesh);
    });

    /* ---- أجسام الالتقاط لتحديد وردة بالنقر ---- */
    for (k = 0; k < pickMeshes.length; k++) pickMeshes[k].geometry.dispose();
    pickMeshes = [];
    if (!pickMat) pickMat = new THREE.MeshBasicMaterial({ visible: false });
    for (k = 0; k < pickList.length; k++) {
      var pk = pickList[k];
      var sph = new THREE.Mesh(new THREE.SphereGeometry(0.46 * pk.sc, 8, 6), pickMat);
      sph.position.copy(pk.P);
      sph.userData.k = pk.k;
      sph.updateMatrixWorld(true);
      pickMeshes.push(sph);
    }
    if (selIndex >= pickList.length) selIndex = -1;
    updateSelRing();

    /* ---- تأطير الكاميرا ---- */
    if (keyLight) {
      var want = total > 30 ? 1024 : 2048;
      if (!lightMode && keyLight.shadow.mapSize.width !== want) {
        keyLight.shadow.mapSize.set(want, want);
        if (keyLight.shadow.map) { keyLight.shadow.map.dispose(); keyLight.shadow.map = null; }
      }
    }
    var box = new THREE.Box3().setFromObject(bouquetGroup);
    var size = box.getSize(new THREE.Vector3());
    var bc = box.getCenter(new THREE.Vector3());
    cam.target.set(0, bc.y, 0);
    var vFov = camera.fov * Math.PI / 180, aspect = camera.aspect || 1;
    var wide = Math.max(size.x, size.z);
    var dV = (size.y * 0.5) / Math.tan(vFov / 2);
    var dH = (wide * 0.5) / (Math.tan(vFov / 2) * aspect);
    fitDist = Math.max(dV, dH) * 1.06 + 0.3;
    cam.minD = Math.max(1.6, fitDist * 0.4);
    cam.maxD = fitDist * 2.6;
    dirty = true;
  }

  function updateSelRing() {
    if (selRing) { scene.remove(selRing); selRing.geometry.dispose(); selRing = null; }
    if (selIndex < 0 || !pickList[selIndex]) return;
    var pk = pickList[selIndex];
    var geo = new THREE.TorusGeometry(0.42 * pk.sc, 0.016 * pk.sc, 8, 40);
    var mat = new THREE.MeshBasicMaterial({ color: 0xc4717f, transparent: true, opacity: 0.95, depthTest: false });
    selRing = new THREE.Mesh(geo, mat);
    selRing.renderOrder = 999;
    var q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), pk.axis);
    selRing.quaternion.copy(q);
    selRing.position.copy(pk.P).add(pk.axis.clone().multiplyScalar(0.12 * pk.sc));
    scene.add(selRing);
    dirty = true;
  }
  function pickAt(clientX, clientY) {
    if (!pickMeshes.length) return;
    var rect = el("view").getBoundingClientRect();
    var v = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    if (!raycaster) raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(v, camera);
    var hits = raycaster.intersectObjects(pickMeshes, false);
    selIndex = hits.length ? hits[0].object.userData.k : -1;
    updateSelRing();
    renderSelPanel();
  }

  function fitView() {
    cam.dist = Math.min(cam.maxD, Math.max(cam.minD, fitDist));
    cam.az = -0.38; cam.pol = 1.26;
    dirty = true;
  }

  /* ============ الواجهة ============ */
  function swatchEl(color, pressed, onClick, label) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "sw";
    b.style.background = color.clear
      ? "linear-gradient(135deg,#ffffff 0 45%,#e7ded6 45% 100%)"
      : color.hex;
    b.setAttribute("aria-pressed", pressed ? "true" : "false");
    b.title = swName(color);
    b.setAttribute("aria-label", (label || tr("label.color")) + " " + swName(color));
    b.addEventListener("click", onClick);
    return b;
  }
  function customSwatch(current, onPick, isCustom) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "sw custom" + (isCustom ? " on" : "");
    b.style.background = isCustom
      ? current
      : "conic-gradient(#e24a5e,#f0b429,#78c48a,#4aa3e2,#9a6ad0,#e24a5e)";
    b.title = tr("label.customColor");
    b.setAttribute("aria-label", tr("label.pickCustomColor"));
    b.setAttribute("aria-pressed", isCustom ? "true" : "false");
    b.addEventListener("click", function () {
      var inp = el("colorInput");
      inp.value = current || "#e59ab0";
      inp.oninput = function () { onPick(inp.value); };
      inp.onchange = function () { onPick(inp.value); };
      inp.click();
    });
    return b;
  }

  var GLYPHS = {
    rose: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="14" r="11" fill="#f0a6ba"/><circle cx="16" cy="14" r="7" fill="#e58aa3"/><circle cx="16" cy="14" r="3.4" fill="#cf6f88"/><path d="M16 25v6" stroke="#728f5c" stroke-width="2.2" stroke-linecap="round"/></svg>',
    tulip: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 11c0-3 3.6-5 8-5s8 2 8 5c0 6-3.6 10-8 10S8 17 8 11z" fill="#cf2438"/><path d="M12 7c1.4 4 1.4 9 0 13M20 7c-1.4 4-1.4 9 0 13" stroke="#a81c2d" stroke-width="1.4" fill="none"/><path d="M16 21v9" stroke="#728f5c" stroke-width="2.2" stroke-linecap="round"/></svg>',
    peony: '<svg viewBox="0 0 32 32" aria-hidden="true"><g fill="#e596aa"><circle cx="16" cy="9.5" r="5.2"/><circle cx="9.5" cy="14" r="5.2"/><circle cx="22.5" cy="14" r="5.2"/><circle cx="12.5" cy="20" r="5"/><circle cx="19.5" cy="20" r="5"/></g><circle cx="16" cy="15" r="4" fill="#e8c15c"/></svg>',
    orchid: '<svg viewBox="0 0 32 32" aria-hidden="true"><g fill="#8a58b2"><ellipse cx="16" cy="6.5" rx="3.2" ry="5.5"/><ellipse cx="7" cy="13" rx="5.5" ry="3.2" transform="rotate(-25 7 13)"/><ellipse cx="25" cy="13" rx="5.5" ry="3.2" transform="rotate(25 25 13)"/><ellipse cx="10.5" cy="22" rx="3.6" ry="5" transform="rotate(25 10.5 22)"/><ellipse cx="21.5" cy="22" rx="3.6" ry="5" transform="rotate(-25 21.5 22)"/></g><circle cx="16" cy="15.5" r="4.2" fill="#f0d9ea"/><circle cx="16" cy="15.5" r="1.8" fill="#ebc657"/></svg>',
    lily: '<svg viewBox="0 0 32 32" aria-hidden="true"><g fill="#f0cdd6" stroke="#dfa9b8" stroke-width=".8"><ellipse cx="16" cy="7" rx="3" ry="6.5"/><ellipse cx="7.5" cy="12.5" rx="3" ry="6.5" transform="rotate(-60 7.5 12.5)"/><ellipse cx="24.5" cy="12.5" rx="3" ry="6.5" transform="rotate(60 24.5 12.5)"/><ellipse cx="10.5" cy="22" rx="3" ry="6.5" transform="rotate(-25 10.5 22)"/><ellipse cx="21.5" cy="22" rx="3" ry="6.5" transform="rotate(25 21.5 22)"/></g><g stroke="#c98b3c" stroke-width="1.3" stroke-linecap="round"><path d="M16 15l-3.5 6M16 15l3.5 6M16 15v7"/></g></svg>',
    hydrangea: '<svg viewBox="0 0 32 32" aria-hidden="true"><g fill="#9fb6d8"><circle cx="16" cy="8" r="4.2"/><circle cx="9" cy="12.5" r="4.2"/><circle cx="23" cy="12.5" r="4.2"/><circle cx="11.5" cy="20" r="4.2"/><circle cx="20.5" cy="20" r="4.2"/><circle cx="16" cy="15" r="4.2"/></g><g fill="#eef2f8"><circle cx="16" cy="8" r="1.4"/><circle cx="9" cy="12.5" r="1.4"/><circle cx="23" cy="12.5" r="1.4"/><circle cx="11.5" cy="20" r="1.4"/><circle cx="20.5" cy="20" r="1.4"/><circle cx="16" cy="15" r="1.4"/></g></svg>',
    sunflower: '<svg viewBox="0 0 32 32" aria-hidden="true"><g fill="#f0bb2a"><ellipse cx="16" cy="4.5" rx="2.2" ry="4.5"/><ellipse cx="16" cy="27.5" rx="2.2" ry="4.5"/><ellipse cx="4.5" cy="16" rx="4.5" ry="2.2"/><ellipse cx="27.5" cy="16" rx="4.5" ry="2.2"/><ellipse cx="8" cy="8" rx="2.2" ry="4.5" transform="rotate(45 8 8)"/><ellipse cx="24" cy="24" rx="2.2" ry="4.5" transform="rotate(45 24 24)"/><ellipse cx="24" cy="8" rx="2.2" ry="4.5" transform="rotate(-45 24 8)"/><ellipse cx="8" cy="24" rx="2.2" ry="4.5" transform="rotate(-45 8 24)"/></g><circle cx="16" cy="16" r="6.4" fill="#5a3a1e"/></svg>'
  };
  var SHAPE_ICONS = {
    cone: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 7l10 21L26 7" stroke-linejoin="round"/><path d="M6 7q5 3 10 3t10-3"/></svg>',
    round: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="16" cy="14" r="9"/><path d="M11 22l5 7 5-7" stroke-linejoin="round"/></svg>',
    square: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M16 4l11 11-11 11L5 15z" stroke-linejoin="round"/><path d="M9 11h14"/></svg>',
    ruffle: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 9q3-4 5.5 0T16 9t5.5 0T27 9" stroke-linecap="round"/><path d="M6 9l10 19L26 9" stroke-linejoin="round"/></svg>'
  };

  function renderTypes() {
    var box = el("types");
    box.innerHTML = "";
    TYPE_ORDER.forEach(function (t) {
      var d = FLOWERS[t];
      var b = document.createElement("button");
      b.type = "button";
      b.className = "type";
      b.setAttribute("aria-pressed", picker.type === t ? "true" : "false");
      b.innerHTML = '<span class="glyph">' + GLYPHS[t] + "</span><span><b></b><small></small></span>";
      var tx = b.lastChild;
      tx.firstChild.textContent = tr(d.key);
      tx.lastChild.textContent = tr(d.noteKey);
      b.addEventListener("click", function () {
        picker.type = t;
        picker.hex = d.colors[0].hex;
        picker.cname = d.colors[0].name;
        renderTypes();
        renderTypeColors();
      });
      box.appendChild(b);
    });
  }
  function renderTypeColors() {
    var box = el("typeColors");
    box.innerHTML = "";
    var d = FLOWERS[picker.type];
    var known = false;
    d.colors.forEach(function (c) {
      var on = c.hex.toLowerCase() === picker.hex.toLowerCase();
      if (on) known = true;
      box.appendChild(swatchEl(c, on, function () {
        picker.hex = c.hex; picker.cname = c.name; renderTypeColors();
      }, tr("label.color")));
    });
    box.appendChild(customSwatch(picker.hex, function (hex) {
      picker.hex = hex; picker.cname = "لون مخصّص"; renderTypeColors();
    }, !known));
    el("colorLabel").textContent = tr("label.flowerColor") + " · " + tr(d.key) +
      " — " + dispColor(picker.type, picker.hex, picker.cname);
  }

  function renderList() {
    var box = el("list");
    box.innerHTML = "";
    if (!state.groups.length) {
      box.innerHTML = '<div class="empty"></div>';
      box.firstChild.textContent = tr("stage.empty");
    }
    state.groups.forEach(function (g) {
      var d = FLOWERS[g.type];
      var item = document.createElement("div");
      item.className = "item";
      var main = document.createElement("div");
      main.className = "item-main";

      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "dot";
      dot.style.background = g.hex;
      dot.title = tr("title.changeColor");
      dot.setAttribute("aria-label", tr("aria.changeColorOf",
        { type: tr(d.key), color: dispColor(g.type, g.hex, g.cname) }));
      dot.addEventListener("click", function () { item.classList.toggle("open"); });

      var name = document.createElement("div");
      name.className = "name";
      name.innerHTML = "<span></span><small></small>";
      name.firstChild.textContent = tr(d.key);
      name.lastChild.textContent = dispColor(g.type, g.hex, g.cname);

      var st = document.createElement("div");
      st.className = "stepper";
      st.setAttribute("role", "group");
      st.setAttribute("aria-label", tr("aria.countOf", { type: tr(d.key) }));
      var minus = document.createElement("button");
      minus.type = "button"; minus.textContent = "−";
      minus.setAttribute("aria-label", tr("aria.decreaseOf", { type: tr(d.key) }));
      var out = document.createElement("output");
      out.textContent = ar(g.count);
      var plus = document.createElement("button");
      plus.type = "button"; plus.textContent = "+";
      plus.setAttribute("aria-label", tr("aria.increaseOf", { type: tr(d.key) }));
      minus.addEventListener("click", function () {
        g.count--;
        if (g.count <= 0) state.groups = state.groups.filter(function (x) { return x !== g; });
        apply();
      });
      plus.addEventListener("click", function () {
        if (totalFlowers() >= MAX_FLOWERS) { toast(tr("toast.max", { n: ar(MAX_FLOWERS) })); return; }
        g.count++; apply();
      });
      st.appendChild(minus); st.appendChild(out); st.appendChild(plus);

      var del = document.createElement("button");
      del.type = "button";
      del.className = "icon-btn";
      del.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>';
      del.title = tr("title.delete");
      del.setAttribute("aria-label", tr("aria.deleteOf",
        { type: tr(d.key), color: dispColor(g.type, g.hex, g.cname) }));
      del.addEventListener("click", function () {
        state.groups = state.groups.filter(function (x) { return x !== g; });
        apply();
        toast(tr("toast.deleted", { type: tr(d.key) }));
      });

      main.appendChild(dot); main.appendChild(name); main.appendChild(st); main.appendChild(del);

      var pal = document.createElement("div");
      pal.className = "item-palette";
      function setColor(hex, cname) {
        g.hex = hex; g.cname = cname;
        var twin = state.groups.filter(function (x) {
          return x !== g && x.type === g.type && x.hex.toLowerCase() === hex.toLowerCase();
        })[0];
        if (twin) {
          twin.count = Math.min(MAX_FLOWERS, twin.count + g.count);
          state.groups = state.groups.filter(function (x) { return x !== g; });
        }
        apply();
      }
      var known2 = false;
      d.colors.forEach(function (c) {
        var on = c.hex.toLowerCase() === g.hex.toLowerCase();
        if (on) known2 = true;
        pal.appendChild(swatchEl(c, on, function () { setColor(c.hex, c.name); }, tr("label.color")));
      });
      pal.appendChild(customSwatch(g.hex, function (hex) { setColor(hex, "لون مخصّص"); }, !known2));

      item.appendChild(main);
      item.appendChild(pal);
      box.appendChild(item);
    });
  }

  function renderDecor() {
    var box = el("decor");
    box.innerHTML = "";
    [
      { k: "gyp" }, { k: "euc" }, { k: "leaves" }
    ].forEach(function (d) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.setAttribute("aria-pressed", state.decor[d.k] ? "true" : "false");
      b.innerHTML = '<b></b><small></small>';
      b.firstChild.textContent = tr("decor." + d.k);
      b.lastChild.textContent = tr("decor." + d.k + ".hint");
      b.addEventListener("click", function () { state.decor[d.k] = !state.decor[d.k]; apply(); });
      box.appendChild(b);
    });
  }
  var BOUQUET_ICONS = {
    dome: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="16" cy="12" r="9"/><path d="M11 20l5 9 5-9" stroke-linejoin="round"/></svg>',
    heart: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M16 22S6 15.5 6 10.2A4.6 4.6 0 0 1 16 7a4.6 4.6 0 0 1 10 3.2C26 15.5 16 22 16 22z" stroke-linejoin="round"/><path d="M13 23l3 7 3-7" stroke-linejoin="round"/></svg>',
    tall: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><ellipse cx="16" cy="12" rx="6.5" ry="10"/><path d="M12 23l4 7 4-7" stroke-linejoin="round"/></svg>',
    free: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 13a7 7 0 0 1 13-3 6 6 0 0 1 5 9c-3 4-11 5-15 1a6 6 0 0 1-3-7z" stroke-linejoin="round"/><path d="M14 22l2 8 3-6" stroke-linejoin="round"/></svg>'
  };
  function renderBouquetShapes() {
    var box = el("bouquetShapes");
    box.innerHTML = "";
    SHAPES.forEach(function (s) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "shape";
      b.setAttribute("aria-pressed", state.shape === s.id ? "true" : "false");
      b.innerHTML = BOUQUET_ICONS[s.id] + "<span></span>";
      b.lastChild.textContent = tr(s.key);
      b.addEventListener("click", function () { state.shape = s.id; apply(true); });
      box.appendChild(b);
    });
  }

  var SLIDERS = [
    { k: "h", min: -0.8, max: 0.8, step: 0.02, def: 0, fmt: function (v) { return (v >= 0 ? "+" : "−") + Math.abs(v).toFixed(2); } },
    { k: "s", min: 0.55, max: 1.6, step: 0.01, def: 1, fmt: function (v) { return "×" + v.toFixed(2); } },
    { k: "r", min: -0.6, max: 0.9, step: 0.02, def: 0, fmt: function (v) { return (v >= 0 ? "+" : "−") + Math.abs(v).toFixed(2); } },
    { k: "az", min: -3.14, max: 3.14, step: 0.04, def: 0, fmt: function (v) { return Math.round(v * 180 / Math.PI) + "°"; } }
  ];
  function renderSelPanel() {
    var sec = el("selSec");
    if (selIndex < 0 || !pickList[selIndex]) { sec.hidden = true; return; }
    sec.hidden = false;
    var pk = pickList[selIndex];
    el("selTitle").textContent = tr("stage.selectedTitle",
      { type: fLabel(pk.type), color: dispColor(pk.type, pk.hex, pk.cname), n: ar(selIndex + 1) });
    var box = el("selSliders");
    box.innerHTML = "";
    var tw = state.tweaks[selIndex] || {};
    SLIDERS.forEach(function (sl) {
      var row = document.createElement("label");
      row.className = "sld";
      var name = document.createElement("span");
      name.textContent = tr("slider." + sl.k);
      var input = document.createElement("input");
      input.type = "range";
      input.min = sl.min; input.max = sl.max; input.step = sl.step;
      input.value = tw[sl.k] != null ? tw[sl.k] : sl.def;
      input.setAttribute("aria-label", tr("aria.sliderFor", { label: tr("slider." + sl.k) }));
      var out = document.createElement("output");
      out.textContent = sl.fmt(+input.value);
      input.addEventListener("input", function () {
        var v = +input.value;
        out.textContent = sl.fmt(v);
        var t = state.tweaks[selIndex] || (state.tweaks[selIndex] = {});
        t[sl.k] = v;
        apply();
      });
      row.appendChild(name); row.appendChild(input); row.appendChild(out);
      box.appendChild(row);
    });
  }
  function renderCardUI() {
    el("cardToggle").setAttribute("aria-pressed", state.card.on ? "true" : "false");
    el("cardToggle").textContent = state.card.on ? tr("btn.cardOn") : tr("btn.cardOff");
    if (el("cardText").value !== state.card.text) el("cardText").value = state.card.text;
    if (el("cardSign").value !== state.card.sign) el("cardSign").value = state.card.sign;
    var box = el("cardColors");
    box.innerHTML = "";
    CARD_COLORS.forEach(function (c, i) {
      box.appendChild(swatchEl(c, state.card.color === i, function () {
        state.card.color = i; refreshCard(); renderCardUI();
      }, tr("label.cardColor")));
    });
  }

  function renderShapes() {
    var box = el("shapes");
    box.innerHTML = "";
    WRAPS.forEach(function (w) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "shape";
      b.setAttribute("aria-pressed", state.wrap === w.id ? "true" : "false");
      b.innerHTML = SHAPE_ICONS[w.id] + "<span></span>";
      b.lastChild.textContent = tr(w.key);
      b.addEventListener("click", function () { state.wrap = w.id; apply(); });
      box.appendChild(b);
    });
  }
  function renderWrapColors() {
    var box = el("wrapColors");
    box.innerHTML = "";
    WRAP_COLORS.forEach(function (c, i) {
      box.appendChild(swatchEl(c, state.wrapColor === i, function () { state.wrapColor = i; apply(); }, tr("label.wrapColor")));
    });
  }
  function renderRibbonColors() {
    var box = el("ribbonColors");
    box.innerHTML = "";
    RIBBON_COLORS.forEach(function (c, i) {
      box.appendChild(swatchEl(c, state.ribbonColor === i, function () { state.ribbonColor = i; apply(); }, tr("label.ribbonColor")));
    });
  }
  function renderBadges() {
    var n = totalFlowers();
    el("totalChip").textContent = tr("stage.totalChip", { n: ar(n), max: ar(MAX_FLOWERS) });
    el("badgeCount").textContent = ar(n);
    var kinds = {};
    state.groups.forEach(function (g) { kinds[g.type] = true; });
    var names = Object.keys(kinds).map(function (t) { return fLabel(t); });
    var wrapName = tr(WRAPS.filter(function (w) { return w.id === state.wrap; })[0].key);
    el("stageMix").textContent = tr("stage.mix", {
      flowers: names.length ? names.join(" + ") : tr("stage.noFlowers"),
      wrap: wrapName,
      color: swName(WRAP_COLORS[state.wrapColor])
    });
  }

  var pending = false;
  function apply(refit) {
    renderList();
    renderBouquetShapes();
    renderSelPanel();
    renderCardUI();
    renderDecor();
    renderShapes();
    renderWrapColors();
    renderRibbonColors();
    renderBadges();
    el("cntOut").textContent = ar(picker.count);
    if (!renderer || pending) return;
    pending = true;
    requestAnimationFrame(function () {
      pending = false;
      rebuild();
      if (refit) fitView();
      else cam.dist = Math.min(cam.maxD, Math.max(cam.minD, cam.dist));
    });
  }
  function setAutoBtn() { el("autoBtn").setAttribute("aria-pressed", auto ? "true" : "false"); }

  /* ============ حفظ الصورة ============ */
  var lastBlob = null;
  function snapshot(mult) {
    var stage = el("stage"), w = stage.clientWidth, h = stage.clientHeight;
    var oldPR = renderer.getPixelRatio();
    var want = (window.devicePixelRatio || 1) * (mult || 1.8);
    renderer.setPixelRatio(Math.max(1, Math.min(mult && mult > 2 ? 4 : 2.5, want, 2400 / Math.max(1, w))));
    updateCamera();
    renderer.render(scene, camera);
    var src = renderer.domElement;
    var out = document.createElement("canvas");
    out.width = src.width; out.height = src.height;
    var ctx = out.getContext("2d");
    var gr = ctx.createRadialGradient(out.width * 0.5, out.height * 0.08, 0, out.width * 0.5, out.height * 0.08, out.height * 1.25);
    gr.addColorStop(0, "#fffaf6");
    gr.addColorStop(0.45, "#f8ebe3");
    gr.addColorStop(1, "#efdcd0");
    ctx.fillStyle = gr;
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(src, 0, 0, out.width, out.height);
    renderer.setPixelRatio(oldPR);
    renderer.setSize(w, h, false);
    dirty = true;
    return out;
  }
  function openSave(preCanvas) {
    var canvas = (preCanvas && preCanvas.toDataURL) ? preCanvas : snapshot();
    el("shotImg").src = canvas.toDataURL("image/png");
    el("modal").classList.add("open");
    el("closeModal").focus();
    lastBlob = null;
    if (canvas.toBlob) canvas.toBlob(function (b) { lastBlob = b; }, "image/png");
    if (window.claude && window.claude.use) {
      window.claude.use("downloads").then(function (dl) {
        if (dl) el("modalNote").textContent = tr("modal.saveNoteDl");
      }).catch(function () { });
    }
  }
  function doDownload() {
    if (!lastBlob) {
      var c = snapshot();
      if (c.toBlob) { c.toBlob(function (b) { lastBlob = b; doDownload(); }, "image/png"); return; }
    }
    var name = tr("file.imageName");
    if (window.claude && window.claude.use) {
      window.claude.use("downloads").then(function (dl) {
        if (dl && lastBlob) {
          dl.save({ filename: name, data: lastBlob })
            .then(function () { toast(tr("toast.imageSaved")); })
            .catch(function () { anchorFallback(name); });
        } else anchorFallback(name);
      }).catch(function () { anchorFallback(name); });
    } else anchorFallback(name);
  }
  function anchorFallback(name) {
    try {
      var a = document.createElement("a");
      a.href = el("shotImg").src;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      toast(tr("toast.downloadHint"));
    } catch (e) {
      toast(tr("toast.longPress"));
    }
  }
  function copyImage() {
    if (!navigator.clipboard || !window.ClipboardItem || !lastBlob) {
      toast(tr("toast.copyUnsupported"));
      return;
    }
    navigator.clipboard.write([new ClipboardItem({ "image/png": lastBlob })])
      .then(function () { toast(tr("toast.imageCopied")); })
      .catch(function () { toast(tr("toast.copyFailed")); });
  }

  /* ============ الهدية: الترميز والرابط ============ */
  var B32 = "abcdefghijklmnopqrstuvwxyz234567";
  function b32enc(bytes) {
    var out = "", bits = 0, val = 0, i;
    for (i = 0; i < bytes.length; i++) {
      val = (val << 8) | bytes[i]; bits += 8;
      while (bits >= 5) { out += B32.charAt((val >>> (bits - 5)) & 31); bits -= 5; }
    }
    if (bits > 0) out += B32.charAt((val << (5 - bits)) & 31);
    return out;
  }
  function b32dec(str) {
    var bits = 0, val = 0, out = [], i, k;
    for (i = 0; i < str.length; i++) {
      k = B32.indexOf(str.charAt(i));
      if (k < 0) continue;
      val = (val << 5) | k; bits += 5;
      if (bits >= 8) { out.push((val >>> (bits - 8)) & 255); bits -= 8; }
    }
    return new Uint8Array(out);
  }
  function utf8enc(s) {
    if (window.TextEncoder) return new TextEncoder().encode(s);
    var u = unescape(encodeURIComponent(s)), a = new Uint8Array(u.length), i;
    for (i = 0; i < u.length; i++) a[i] = u.charCodeAt(i);
    return a;
  }
  function utf8dec(b) {
    if (window.TextDecoder) return new TextDecoder().decode(b);
    var s = "", i;
    for (i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
    return decodeURIComponent(escape(s));
  }

  var TYPE_IDS = [];
  (function () { for (var k in FLOWERS) if (FLOWERS.hasOwnProperty(k)) TYPE_IDS.push(k); })();
  function idxOf(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return i; return 0; }

  function giftPayload() {
    var g = [], i;
    for (i = 0; i < state.groups.length; i++) {
      var G = state.groups[i];
      g.push([TYPE_IDS.indexOf(G.type), G.hex.replace("#", ""), G.count, G.cname]);
    }
    var tw = {}, any = false;
    for (var k in state.tweaks) if (state.tweaks.hasOwnProperty(k)) {
      var t = state.tweaks[k], o = {};
      if (t.h) o.h = Math.round(t.h * 100) / 100;
      if (t.s && t.s !== 1) o.s = Math.round(t.s * 100) / 100;
      if (t.r) o.r = Math.round(t.r * 100) / 100;
      if (t.az) o.az = Math.round(t.az * 100) / 100;
      for (var q in o) { tw[k] = o; any = true; break; }
    }
    return {
      v: 1, g: g,
      w: idxOf(WRAPS, state.wrap), wc: state.wrapColor, rc: state.ribbonColor,
      s: idxOf(SHAPES, state.shape),
      d: (state.decor.gyp ? 1 : 0) + (state.decor.euc ? 2 : 0) + (state.decor.leaves ? 4 : 0),
      c: [state.card.color, state.card.design],
      t: any ? tw : 0,
      m: state.gift.msg || "", to: state.gift.to || "", f: state.gift.from || ""
    };
  }
  function applyPayload(p) {
    if (!p || !p.g || !p.g.length) throw new Error(tr("err.badGift"));
    var gs = [], i, n = 1;
    for (i = 0; i < p.g.length && i < 16; i++) {
      var a = p.g[i], type = TYPE_IDS[a[0]] || "rose";
      gs.push({
        id: n++, type: type,
        hex: "#" + String(a[1]).replace(/[^0-9a-fA-F]/g, "").slice(0, 6),
        cname: typeof a[3] === "string" ? a[3].slice(0, 24) : "لون مخصّص",
        count: Math.max(1, Math.min(MAX_FLOWERS, a[2] | 0))
      });
    }
    state.groups = gs;
    state.nextId = n;
    state.wrap = (WRAPS[p.w | 0] || WRAPS[0]).id;
    state.wrapColor = Math.max(0, Math.min(WRAP_COLORS.length - 1, p.wc | 0));
    state.ribbonColor = Math.max(0, Math.min(RIBBON_COLORS.length - 1, p.rc | 0));
    state.shape = (SHAPES[p.s | 0] || SHAPES[0]).id;
    var d = p.d | 0;
    state.decor = { gyp: !!(d & 1), euc: !!(d & 2), leaves: !!(d & 4) };
    state.tweaks = (p.t && typeof p.t === "object") ? p.t : {};
    var c = p.c || [0, 0];
    state.gift = {
      msg: String(p.m || "").slice(0, 200),
      to: String(p.to || "").slice(0, 28),
      from: String(p.f || "").slice(0, 28)
    };
    state.card = {
      on: !!(state.gift.msg || state.gift.to || state.gift.from),
      text: state.gift.msg.slice(0, 60),
      sign: state.gift.from ? tr("reveal.signPrefix", { name: state.gift.from }) : "",
      to: state.gift.to,
      color: Math.max(0, Math.min(CARD_COLORS.length - 1, c[0] | 0)),
      design: Math.max(0, Math.min(CARD_DESIGNS.length - 1, c[1] | 0))
    };
  }

  function packGift(cb) {
    var bytes = utf8enc(JSON.stringify(giftPayload()));
    if (window.CompressionStream && window.Blob && window.Response) {
      try {
        new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream("deflate-raw")))
          .arrayBuffer()
          .then(function (ab) { cb("gz" + b32enc(new Uint8Array(ab))); })
          .catch(function () { cb("gj" + b32enc(bytes)); });
        return;
      } catch (e) { }
    }
    cb("gj" + b32enc(bytes));
  }
  function unpackGift(code, cb, fail) {
    try {
      var tag = code.slice(0, 2), data = b32dec(code.slice(2));
      if (tag === "gz") {
        if (!window.DecompressionStream) { fail(); return; }
        new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw")))
          .arrayBuffer()
          .then(function (ab) { cb(JSON.parse(utf8dec(new Uint8Array(ab)))); })
          .catch(fail);
      } else if (tag === "gj") {
        cb(JSON.parse(utf8dec(data)));
      } else fail();
    } catch (e) { fail(); }
  }
  function giftIdFromPath() {
    var m = (location.pathname || "").match(/^\/g\/([1-9A-HJ-NP-Za-km-z]{6,16})\/?$/);
    return m ? m[1] : null;
  }
  function stripTracking() {                       /* إزالة utm_source وأخواتها من الرابط */
    try {
      if (!location.search || !window.history || !history.replaceState) return;
      var keep = [], changed = false;
      location.search.replace(/^\?/, "").split("&").forEach(function (kv) {
        if (!kv) return;
        var k = kv.split("=")[0].toLowerCase();
        if (/^(utm_|fbclid|gclid|igshid|mc_eid|ref_src)/.test(k)) { changed = true; return; }
        keep.push(kv);
      });
      if (changed) {
        history.replaceState(null, "",
          location.pathname + (keep.length ? "?" + keep.join("&") : "") + (location.hash || ""));
      }
    } catch (e) { }
  }
  function fetchGift(id, ok, fail) {
    var pre = window.__giftPre;                  /* الطلب بدأ في <head> قبل تحميل المحرّك */
    if (pre && pre.id === id && pre.p) {
      window.__giftPre = null;
      pre.p.then(function (r) { routeGift(r, ok, fail); })
        .catch(function () { fail("network", tr("err.network")); });
      return;
    }
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
    var opt = ctrl ? { signal: ctrl.signal } : {};
    fetch("/api/gifts/" + encodeURIComponent(id), opt).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { return { st: r.status, body: j }; });
    }).then(function (r) {
      clearTimeout(timer);
      routeGift(r, ok, fail);
    }).catch(function () {
      clearTimeout(timer);
      fail("network", tr("err.network"));
    });
  }
  function routeGift(r, ok, fail) {
    if (r.st === 200 && r.body && r.body.gift) ok(r.body.gift);
    else if (r.st === 404) fail("not_found", tr("err.notFound"));
    else fail("server", tr("err.server"));
  }
  function giftCode() {
    var h = (location.hash || "").replace(/^#/, "");
    return /^g[zj][a-z2-7]{16,}$/.test(h) ? h : null;
  }
  function giftURL(code) {
    return location.origin + location.pathname + location.search + "#" + code;
  }

  /* ============ الهدية: الواجهة ============ */
  var giftCache = { sig: "", url: "" }, giftTypeTimer = null;         /* لا تُنشأ هدية جديدة عند تكرار النسخ */

  function renderGiftUI() {
    var box = el("gDesigns");
    box.innerHTML = "";
    CARD_DESIGNS.forEach(function (d, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "dsg"; b.textContent = tr(d.key);
      b.setAttribute("aria-pressed", state.card.design === i ? "true" : "false");
      b.addEventListener("click", function () { state.card.design = i; refreshCard(); renderGiftUI(); renderCardUI(); });
      box.appendChild(b);
    });
    var cb = el("gColors");
    cb.innerHTML = "";
    CARD_COLORS.forEach(function (c, i) {
      cb.appendChild(swatchEl(c, state.card.color === i, function () {
        state.card.color = i; refreshCard(); renderGiftUI(); renderCardUI();
      }, tr("label.cardColor")));
    });
  }
  function giftStep(n) {
    el("gs1").classList.toggle("on", n === 1);
    el("gs2").classList.toggle("on", n === 2);
  }
  function giftError(msg) {
    var e = el("gErr");
    if (!msg) { e.hidden = true; e.textContent = ""; return; }
    e.hidden = false;
    e.textContent = msg;
  }
  function openGiftModal() {
    el("gMsg").value = state.gift.msg;
    el("gTo").value = state.gift.to;
    el("gFrom").value = state.gift.from;
    renderGiftUI();
    giftError("");
    el("gCopied").hidden = true;
    el("gCopied").classList.remove("show");
    giftStep(1);
    el("giftModal").classList.add("open");
    el("gMsg").focus();
  }
  function closeGiftModal() {
    el("giftModal").classList.remove("open");
    el("giftBtn").focus();
  }
  function readGiftFields() {
    state.gift.msg = el("gMsg").value.trim().slice(0, 200);
    state.gift.to = el("gTo").value.trim().slice(0, 28);
    state.gift.from = el("gFrom").value.trim().slice(0, 28);
    /* لا بطاقة فارغة ولا نصّ افتراضي: البطاقة تظهر فقط إن كتب المستخدم شيئًا */
    state.card.on = !!(state.gift.msg || state.gift.to || state.gift.from);
    state.card.text = state.gift.msg.slice(0, 60);
    state.card.sign = state.gift.from ? tr("reveal.signPrefix", { name: state.gift.from }) : "";
    state.card.to = state.gift.to;
    refreshCard();
    apply(false);
  }

  /* صورة الهدية: الباقة + شريط الرسالة اختياريًا */
  function composeGift(withMsg, hd) {
    var base = snapshot(hd ? 3 : 1.8);
    var msg = state.gift.msg, to = state.gift.to, from = state.gift.from;
    if (!withMsg || !(msg || to || from)) return base;
    var W = base.width, H = base.height, S = W / 1000;
    var out = canvas2d(W, H), x = out.getContext("2d");
    x.drawImage(base, 0, 0);
    var padH = (msg ? 210 : 130) * S;
    var gy = x.createLinearGradient(0, H - padH * 1.6, 0, H);
    gy.addColorStop(0, "rgba(255,250,246,0)");
    gy.addColorStop(0.55, "rgba(255,249,245,.86)");
    gy.addColorStop(1, "rgba(252,240,234,.97)");
    x.fillStyle = gy;
    x.fillRect(0, H - padH * 1.7, W, padH * 1.7);
    x.direction = "rtl"; x.textAlign = "center";
    var cy = H - padH;
    var og = x.createLinearGradient(W / 2 - 70 * S, 0, W / 2 + 70 * S, 0);
    og.addColorStop(0, "rgba(196,113,127,0)");
    og.addColorStop(0.5, "rgba(196,113,127,.8)");
    og.addColorStop(1, "rgba(196,113,127,0)");
    x.fillStyle = og; x.fillRect(W / 2 - 70 * S, cy - 4 * S, 140 * S, 1.6 * S);
    if (to) {
      x.font = '400 ' + Math.round(26 * S) + 'px "Tajawal",sans-serif';
      x.fillStyle = "#9a7f72";
      x.fillText(tr("reveal.cardTo", { name: to }), W / 2, cy + 36 * S);
    }
    if (msg) {
      var size = msg.length > 90 ? 32 : msg.length > 45 ? 38 : 44;
      x.font = '600 ' + Math.round(size * S) + 'px "Reem Kufi","Tajawal",sans-serif';
      x.fillStyle = "#5c4039";
      var words = msg.split(/\s+/), lines = [], cur = "";
      for (var i = 0; i < words.length; i++) {
        var trial = cur ? cur + " " + words[i] : words[i];
        if (x.measureText(trial).width > W - 180 * S && cur) { lines.push(cur); cur = words[i]; }
        else cur = trial;
      }
      if (cur) lines.push(cur);
      lines = lines.slice(0, 3);
      var y0 = cy + (to ? 96 : 56) * S;
      for (i = 0; i < lines.length; i++) x.fillText(lines[i], W / 2, y0 + i * size * 1.45 * S);
    }
    if (from) {
      x.font = '400 ' + Math.round(26 * S) + 'px "Tajawal",sans-serif';
      x.fillStyle = "#8d7a71";
      x.fillText(tr("reveal.signPrefix", { name: from }), W / 2, H - 42 * S);
    }
    return out;
  }
  /* ===== إنشاء رابط الهدية القصير عبر الخادم ===== */
  function shortURL(path) { return location.origin + path; }

  function postGift(payload, ok, fail) {
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
    var opt = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ gift: payload })
    };
    if (ctrl) opt.signal = ctrl.signal;
    fetch("/api/gifts", opt).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, status: r.status, body: j }; });
    }).then(function (r) {
      clearTimeout(timer);
      if (r.ok && r.body && r.body.path) ok(r.body);
      else fail(tr("err.saveGift"));
    }).catch(function () {
      clearTimeout(timer);
      fail(tr("err.network"));
    });
  }

  function busy(btn, on, label) {
    btn.setAttribute("aria-busy", on ? "true" : "false");
    btn.innerHTML = on ? '<span class="spin"></span>' + label : label;
  }

  function sendGift() {
    readGiftFields();
    giftError("");
    var payload = giftPayload();
    var sig = JSON.stringify(payload);
    if (giftCache.sig === sig && giftCache.url) {      /* نفس الباقة: نفس الرابط */
      showGiftLink(giftCache.url);
      return;
    }
    var btn = el("gSend");
    busy(btn, true, tr("btn.preparing"));
    postGift(payload, function (body) {
      busy(btn, false, tr("btn.createLink"));
      giftCache = { sig: sig, url: shortURL(body.path) };
      showGiftLink(giftCache.url);
    }, function (msg) {
      busy(btn, false, tr("btn.createLink"));
      giftError(msg);
    });
  }
  function showGiftLink(url) {
    el("gLink").value = url;
    el("gLinkText").textContent = url;
    var ok = el("gCopied");
    ok.hidden = true; ok.classList.remove("show");
    giftStep(2);
    el("gCopy").focus();
  }
  function copyGiftLink() {
    var url = el("gLink").value, ok = el("gCopied");
    function done() {
      ok.hidden = false;
      requestAnimationFrame(function () { ok.classList.add("show"); });
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done).catch(legacyCopy);
    } else legacyCopy();
    function legacyCopy() {
      try {
        var i = el("gLink");
        i.classList.remove("sr");
        i.select(); i.setSelectionRange(0, 99999);
        var okc = document.execCommand("copy");
        i.classList.add("sr");
        if (okc) { done(); return; }
      } catch (e) { }
      toast(tr("toast.copyManually"));
    }
  }

  /* ============ استلام الهدية ============ */
  var revealT = null, revealFrom = null;
  function makePetals() {
    var box = el("rvPetals"), cols = ["#f3c0cb", "#e9a9b8", "#f7dfe3", "#efd2c6"], i;
    for (i = 0; i < 16; i++) {
      var s = document.createElement("span");
      s.className = "petal";
      var sz = 9 + Math.random() * 13;
      s.style.width = sz + "px";
      s.style.height = sz * 0.72 + "px";
      s.style.background = cols[i % cols.length];
      s.style.insetInlineStart = Math.random() * 100 + "%";
      s.style.setProperty("--dx", (Math.random() * 120 - 60) + "px");
      s.style.animationDuration = (7 + Math.random() * 7) + "s";
      s.style.animationDelay = (-Math.random() * 10) + "s";
      box.appendChild(s);
    }
  }
  function enterGiftMode() {
    document.body.classList.add("gift-mode");
    setTimeout(function () {                 /* بعد استقرار التخطيط بعرض الشاشة كاملة */
      resize();
      rebuild();                             /* إعادة حساب الإطار على النسبة الجديدة */
      fitView();
      var narrow = (el("stage").clientWidth || 1) < 760;
      cam.dist = Math.min(cam.maxD, cam.dist * (narrow ? 1.18 : 1.1));
      dirty = true;
    }, 70);
    var rv = el("reveal");
    rv.hidden = false;
    makePetals();
    fillGiftTexts();
    el("rvOpen").focus();
  }
  /* نصوص شاشة الاستلام: الأسماء والرسالة تُعرض كما كتبها المُرسِل بلا ترجمة */
  function fillGiftTexts() {
    el("rvTo").textContent = state.gift.to ? tr("reveal.to", { name: state.gift.to }) : "";
    el("rvFrom").textContent = state.gift.from ? tr("reveal.from", { name: state.gift.from }) : "";
    el("gmTo").textContent = state.gift.to ? tr("reveal.to", { name: state.gift.to }) : "";
    el("gmFrom").textContent = state.gift.from ? tr("reveal.from", { name: state.gift.from }) : "";
    el("gmText").textContent = state.gift.msg || "";
    el("gmText").style.display = state.gift.msg ? "" : "none";
  }

  function playReveal() {
    var rv = el("reveal");
    rv.classList.add("gone");
    setTimeout(function () { rv.hidden = true; }, 1000);
    revealFrom = { dist: cam.dist * 1.85, az: cam.az - 1.15, pol: cam.pol + 0.22, to: { dist: cam.dist, az: cam.az, pol: cam.pol } };
    cam.dist = revealFrom.dist; cam.az = revealFrom.az; cam.pol = revealFrom.pol;
    if (bouquetGroup) bouquetGroup.scale.setScalar(0.72);
    revealT = performance.now();
    dirty = true;
    setTimeout(function () {
      if (!(state.gift.msg || state.gift.to || state.gift.from)) return;
      var g = el("giftMsg");
      g.hidden = false;
      requestAnimationFrame(function () { g.classList.add("in"); });
    }, 2400);
  }
  function stepReveal() {
    var p = (performance.now() - revealT) / 2600;
    if (p >= 1) { p = 1; revealT = null; }
    var e = 1 - Math.pow(1 - p, 3);
    var T = revealFrom.to;
    cam.dist = revealFrom.dist + (T.dist - revealFrom.dist) * e;
    cam.az = revealFrom.az + (T.az - revealFrom.az) * e;
    cam.pol = revealFrom.pol + (T.pol - revealFrom.pol) * e;
    if (bouquetGroup) bouquetGroup.scale.setScalar(0.72 + 0.28 * e);
    dirty = true;
  }
  function leaveGiftMode() {
    location.href = location.origin + "/";
  }
  function showGiftError(kind, msg, retry) {
    el("loading").style.display = "none";
    el("reveal").hidden = true;
    var box = el("giftErr");
    el("geTitle").textContent = tr(kind === "not_found" ? "err.badLinkTitle" : "err.openTitle");
    el("geMsg").textContent = msg;
    var r = el("geRetry");
    r.hidden = !retry;
    r.onclick = retry || null;
    box.hidden = false;
    document.body.classList.add("gift-mode");
  }
  function loadingText(t) {
    var n = el("loadingText");
    if (n) n.textContent = t; else el("loading").textContent = t;
    el("loading").style.display = "";
  }

  /* ============ تطبيق اللغة على الصفحة ============ */
  /* النصوص الثابتة تحمل data-i18n* في HTML؛ والديناميكية تُعاد رسمتها عبر apply() */
  function applyStaticI18n() {
    var d = document, i, nodes;
    nodes = d.querySelectorAll("[data-i18n]");
    for (i = 0; i < nodes.length; i++) nodes[i].textContent = tr(nodes[i].getAttribute("data-i18n"));
    [["data-i18n-ph", "placeholder"], ["data-i18n-aria-label", "aria-label"],
     ["data-i18n-title", "title"], ["data-i18n-alt", "alt"]].forEach(function (pair) {
      var list = d.querySelectorAll("[" + pair[0] + "]");
      for (var j = 0; j < list.length; j++) list[j].setAttribute(pair[1], tr(list[j].getAttribute(pair[0])));
    });
    var L = lang();
    d.documentElement.setAttribute("lang", L);
    d.documentElement.setAttribute("dir", I18 ? I18.dir(L) : "rtl");
    d.title = tr("meta.title");
    function meta(sel, val) { var m = d.querySelector(sel); if (m) m.setAttribute("content", val); }
    meta('meta[name="description"]', tr("meta.description"));
    meta('meta[name="apple-mobile-web-app-title"]', tr("meta.siteName"));
    meta('meta[property="og:locale"]', I18 ? I18.locale(L) : "ar_AR");
    meta('meta[property="og:site_name"]', tr("meta.siteName"));
    meta('meta[property="og:title"]', tr("meta.ogTitle"));
    meta('meta[property="og:description"]', tr("meta.ogDescription"));
    meta('meta[name="twitter:title"]', tr("meta.ogTitle"));
    meta('meta[name="twitter:description"]', tr("meta.ogDescription"));
    var sw = el("langSwitch");
    if (sw) {
      var bs = sw.querySelectorAll("button");
      for (i = 0; i < bs.length; i++) {
        var on = bs[i].getAttribute("data-lang") === L;
        bs[i].setAttribute("aria-pressed", on ? "true" : "false");
        bs[i].textContent = tr("lang." + bs[i].getAttribute("data-lang"));
      }
    }
  }
  function setLanguage(next) {
    if (!I18 || next === lang()) return;
    I18.set(next);
    applyStaticI18n();
    /* النصوص الشخصية (الرسالة والأسماء) لا تُترجَم. يُستبدل النصّ المبدئي وحده */
    if (isDefaultCardText(state.card.text)) {
      state.card.text = defaultCardText(next);
      if (el("cardText")) el("cardText").value = state.card.text;
      refreshCard();
    }
    renderTypes();
    renderTypeColors();
    renderCardUI();
    renderDecor();
    renderWrapColors();
    renderRibbonColors();
    renderGiftUI();
    if (state.gift.from) state.card.sign = tr("reveal.signPrefix", { name: state.gift.from });
    el("cntOut").textContent = ar(picker.count);
    if (document.body.classList.contains("gift-mode")) fillGiftTexts();
    apply(false);
  }
  function bindLangSwitch() {
    var sw = el("langSwitch");
    if (!sw) return;
    sw.addEventListener("click", function (ev) {
      var b = ev.target.closest ? ev.target.closest("button[data-lang]") : null;
      if (b) setLanguage(b.getAttribute("data-lang"));
    });
  }

  /* ============ الربط ============ */
  function closeModal() {
    el("modal").classList.remove("open");
    el("saveBtn").focus();
  }
  function bindUI() {
    renderTypes();
    renderTypeColors();
    el("cntMinus").addEventListener("click", function () {
      picker.count = Math.max(1, picker.count - 1);
      el("cntOut").textContent = ar(picker.count);
    });
    el("cntPlus").addEventListener("click", function () {
      picker.count = Math.min(24, picker.count + 1);
      el("cntOut").textContent = ar(picker.count);
    });
    el("addBtn").addEventListener("click", function () {
      var room = MAX_FLOWERS - totalFlowers();
      if (room <= 0) { toast(tr("toast.full", { n: ar(MAX_FLOWERS) })); return; }
      var add = Math.min(room, picker.count);
      var g = state.groups.filter(function (x) {
        return x.type === picker.type && x.hex.toLowerCase() === picker.hex.toLowerCase();
      })[0];
      if (g) g.count += add;
      else state.groups.push({ id: state.nextId++, type: picker.type, hex: picker.hex, cname: picker.cname, count: add });
      apply(true);
      toast(tr(add < picker.count ? "toast.addedCapped" : "toast.added",
        { n: ar(add), type: fLabel(picker.type), color: dispColor(picker.type, picker.hex, picker.cname) }));
    });
    el("selClose").addEventListener("click", function () { selIndex = -1; updateSelRing(); renderSelPanel(); });
    el("selReset").addEventListener("click", function () {
      if (selIndex >= 0) { delete state.tweaks[selIndex]; renderSelPanel(); apply(); }
    });
    var cardTimer;
    function cardEdited() {
      state.card.text = el("cardText").value;
      state.card.sign = el("cardSign").value;
      clearTimeout(cardTimer);
      cardTimer = setTimeout(refreshCard, 180);
    }
    el("cardText").addEventListener("input", cardEdited);
    el("cardSign").addEventListener("input", cardEdited);
    el("cardToggle").addEventListener("click", function () {
      state.card.on = !state.card.on;
      renderCardUI();
      apply();
    });
    el("saveBtn").addEventListener("click", function () { openSave(); });   /* بلا تمرير حدث النقر */
    el("giftBtn").addEventListener("click", openGiftModal);
    el("gClose1").addEventListener("click", closeGiftModal);
    el("gClose2").addEventListener("click", closeGiftModal);
    el("gSend").addEventListener("click", sendGift);
    el("gCopy").addEventListener("click", copyGiftLink);
    ["gMsg", "gTo", "gFrom"].forEach(function (id) {          /* معاينة حيّة على المجسّم */
      el(id).addEventListener("input", function () {
        clearTimeout(giftTypeTimer);
        giftTypeTimer = setTimeout(readGiftFields, 260);
      });
    });
    el("giftModal").addEventListener("click", function (e) {
      if (e.target === el("giftModal")) closeGiftModal();
    });
    el("rvOpen").addEventListener("click", playReveal);
    el("gmMine").addEventListener("click", leaveGiftMode);
    el("geHome").addEventListener("click", leaveGiftMode);
    el("gmSave").addEventListener("click", function () {
      openSave(composeGift(true, true));          /* الصورة تحمل الرسالة كما وصلت */
    });
    el("resetBtn").addEventListener("click", function () {
      state = defaultState();
      selIndex = -1;
      picker = { type: "rose", hex: "#f0a6ba", cname: "وردي فاتح", count: 7 };
      if (TEX.card) refreshCard();
      renderTypes(); renderTypeColors();
      apply(true);
      toast(tr("toast.resetDone"));
    });
    el("rotL").addEventListener("click", function () { cam.az -= 0.35; dirty = true; });
    el("rotR").addEventListener("click", function () { cam.az += 0.35; dirty = true; });
    el("zIn").addEventListener("click", function () { cam.dist = Math.max(cam.minD, cam.dist * 0.86); dirty = true; });
    el("zOut").addEventListener("click", function () { cam.dist = Math.min(cam.maxD, cam.dist * 1.16); dirty = true; });
    el("autoBtn").addEventListener("click", function () { auto = !auto; setAutoBtn(); dirty = true; });
    el("resetView").addEventListener("click", function () { fitView(); });
    el("closeModal").addEventListener("click", closeModal);
    el("dlBtn").addEventListener("click", doDownload);
    el("copyBtn").addEventListener("click", copyImage);
    el("modal").addEventListener("click", function (e) { if (e.target === el("modal")) closeModal(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && el("modal").classList.contains("open")) closeModal();
    });
  }

  function giftFail() {
    el("loading").style.display = "none";
    state = defaultState();
    apply(true);
    toast(tr("toast.partialLink"));
  }
  function start() {
    try {
      var test = document.createElement("canvas");
      var ok = window.WebGLRenderingContext &&
        (test.getContext("webgl2") || test.getContext("webgl") || test.getContext("experimental-webgl"));
      if (!ok) throw new Error("WebGL غير متاح");
      el("loading").style.display = "none";
      setupScene();
      var gid = giftIdFromPath(), code = giftCode();
      if (gid) {
        loadingText(tr("stage.openingGift"));
        (function load() {
          fetchGift(gid, function (p) {
            try {
              applyPayload(p);
              el("loading").style.display = "none";
              el("giftErr").hidden = true;
              apply(true);
              enterGiftMode();
            } catch (e) {
              showGiftError("not_found", tr("err.incompleteGift"), null);
            }
          }, function (kind, msg) {
            showGiftError(kind, msg, kind === "not_found" ? null : function () {
              el("giftErr").hidden = true;
              document.body.classList.remove("gift-mode");
              loadingText(tr("stage.openingGift"));
              load();
            });
          });
        })();
      } else if (code) {                      /* روابط الهدايا القديمة (#gz…) تبقى تعمل */
        loadingText(tr("stage.openingGift"));
        unpackGift(code, function (p) {
          try {
            applyPayload(p);
            el("loading").style.display = "none";
            apply(true);
            enterGiftMode();
          } catch (e) { giftFail(); }
        }, giftFail);
      } else {
        apply(true);
      }
      loadModels(function () {
        window.__models = modelNames.slice();
        if (modelNames.length) {
          apply(true);
          toast("GLB: " + modelNames.join(", "));
        }
      });
    } catch (e) {
      showEngineError();
      if (window.console && console.error) console.error("bouquet 3D:", e);
    }
  }

  stripTracking();
  applyStaticI18n();
  bindLangSwitch();
  bindUI();
  apply(false);
  bootEngine();
})();
