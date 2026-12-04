مجلد النماذج ثلاثية الأبعاد (GLB / GLTF)
=========================================

ضع ملفات النماذج هنا بجانب ملف manifest.json، وسيستخدمها الموقع تلقائيًا
بدل المجسّمات المولّدة برمجيًا. إن لم يوجد manifest.json يعمل الموقع
بالمجسّمات الحالية بلا أي خطأ.

صيغة manifest.json
------------------
{
  "rose":      { "file": "rose.glb",      "scale": 1.00, "petalMaterials": ["petal","bloom"] },
  "tulip":     { "file": "tulip.glb",     "scale": 1.05, "rotateX": 0, "rotateY": 0 },
  "peony":     { "file": "peony.glb",     "scale": 1.15 },
  "orchid":    { "file": "orchid.glb",    "scale": 1.00 },
  "lily":      { "file": "lily.glb",      "scale": 1.10 },
  "hydrangea": { "file": "hydrangea.glb", "scale": 1.20 },
  "sunflower": { "file": "sunflower.glb", "scale": 1.25 }
}

المفاتيح المسموحة لكل نوع:
  file            اسم ملف ‎.glb‎ داخل هذا المجلد (إلزامي)
  scale           ارتفاع الزهرة بعد التطبيع (1 = الحجم القياسي في الباقة)
  rotateX/rotateY تدوير بالدرجات إن كان النموذج مائلًا أو مضطجعًا
  anchor          "center" (افتراضي) أو "base" لتثبيت قاعدة النموذج
  petalMaterials  أسماء الخامات أو الـ Meshes التي تمثّل البتلات،
                  وهي وحدها التي تأخذ اللون الذي يختاره المستخدم.
                  إن أُهملت يُبحث تلقائيًا عن: petal / flower / bloom / rose / blossom / bud

مواصفات الملفات المطلوبة
------------------------
• الصيغة: ‎.glb‎ واحد لكل نوع مع تضمين الخامات والصور داخله (embedded).
• المحور: ‎Y‎ إلى الأعلى، رأس الزهرة متجه لأعلى، والساق إلى الأسفل.
• النموذج: رأس الزهرة فقط (مع ساق قصيرة أو بدونها) لا باقة كاملة.
• عدد المثلثات: 5,000 – 25,000 لكل زهرة (الباقة تصل إلى ٤٨ زهرة).
• الخامات: PBR قياسي، وخامة البتلات مسمّاة باسم يحوي petal أو flower.
• لون البتلات في النموذج: أبيض أو رمادي محايد حتى يظهر لون المستخدم بدقة.
• الضغط: Draco أو Meshopt مدعومان (Meshopt مُضمَّن؛ أما Draco فيحتاج
  نسخ ملفات فك الضغط draco_decoder.js و draco_decoder.wasm إلى هذا المجلد).

مصادر نماذج مرخّصة
------------------
• Sketchfab — فلتر License: CC0 أو CC-BY (ابحث: rose / peony / tulip 3d model)
• Poly Pizza (poly.pizza) — نماذج CC0 و CC-BY
• Quaternius (quaternius.com) — حزم نباتات CC0
• ambientCG و PolyHaven — خامات ونماذج CC0
• BlenderKit — مكتبة داخل بلندر، فيها قسم مجاني
• TurboSquid / CGTrader / Sketchfab Store — نماذج مدفوعة عالية الجودة
  (ابحث عن "rose flower 3d model glb" مع رخصة تسمح بالاستخدام التجاري)

عند استخدام رخصة CC-BY يجب ذكر اسم المؤلف؛ أضفه في ملف CREDITS.txt هنا.
