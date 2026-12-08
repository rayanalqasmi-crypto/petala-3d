/* باقة من تصميمك — نظام الترجمة
   Petala 3D — translation layer.

   كيف تُضاف لغة جديدة:
   ١) أضِف رمزها إلى SUPPORTED مع اتجاه الكتابة في DIRS.
   ٢) انسخ كائن "en" بالكامل وترجم قيمه (المفاتيح لا تتغيّر أبدًا).
   لا شيء آخر في الكود يحتاج إلى تعديل.

   To add a language: add its code to SUPPORTED, its direction to DIRS,
   then copy the "en" object and translate the values. Keys never change. */
(function (root) {
  "use strict";

  var SUPPORTED = ["ar", "en"];
  var DIRS = { ar: "rtl", en: "ltr" };
  var LOCALES = { ar: "ar_AR", en: "en_US" };
  var FALLBACK = "ar";

  var DICT = {

    /* ============================== العربية ============================== */
    ar: {
      "meta.siteName": "Petala 3D",
      "meta.title": "Petala 3D · زهور لا تذبل أبدًا",
      "meta.description": "Petala 3D — زهور لا تذبل أبدًا: صمّم باقة ورد ثلاثية الأبعاد وأرسلها هدية برسالة إهداء ورابط خاص، بلا تسجيل دخول.",
      "meta.ogTitle": "Petala 3D · وصلتك باقة ورد 💐",
      "meta.ogDescription": "افتح الرابط لترى الباقة بثلاثة أبعاد وتدوّرها ٣٦٠ درجة.",

      "num.1": "١",
      "num.2": "٢",
      "num.3": "٣",
      "num.4": "٤",
      "num.5": "٥",
      "num.6": "٦",
      "num.7": "٧",

      "lang.switch": "تغيير اللغة",
      "lang.ar": "AR",
      "lang.en": "EN",

      "app.title": "Petala 3D",
      "app.tagline": "زهور لا تذبل أبدًا",
      "app.hint": "اختَر الورود والتغليف، وشاهد الباقة تتكوّن أمامك",

      "sec.type": "اختَر نوع الورد",
      "sec.list": "مكوّنات باقتك",
      "sec.selected": "الوردة المحدّدة",
      "sec.shape": "شكل الباقة",
      "sec.decor": "التزيين الأخضر",
      "sec.wrap": "التغليف",
      "sec.ribbon": "شريط التزيين",
      "sec.card": "بطاقة الإهداء",

      "label.flowerColor": "لون الورد",
      "label.wrapColor": "لون التغليف",
      "label.ribbonColor": "لون الشريط",
      "label.cardColor": "لون البطاقة",
      "label.cardDesign": "تصميم البطاقة",
      "label.cardText": "نصّ البطاقة",
      "label.cardSign": "التوقيع (اختياري)",
      "label.color": "لون",
      "label.customColor": "لون مخصّص",
      "label.pickCustomColor": "اختيار لون مخصّص",

      "ph.cardText": "كل عام وأنتِ بخير",
      "ph.cardSign": "من: ...",
      "ph.giftMsg": "اكتب كلمة من القلب… أو اتركها فارغة",
      "ph.giftTo": "اسم المستلم",
      "ph.giftFrom": "اسمك",

      "btn.add": "أضِف إلى الباقة",
      "btn.deselect": "إلغاء التحديد",
      "btn.resetFlower": "إعادة ضبط هذه الوردة",
      "btn.save": "حفظ التصميم كصورة",
      "btn.gift": "إرسال الباقة كهدية",
      "btn.reset": "إعادة التصميم من البداية",
      "btn.download": "تنزيل الصورة",
      "btn.copyImage": "نسخ الصورة",
      "btn.close": "إغلاق",
      "btn.cancel": "إلغاء",
      "btn.createLink": "إنشاء رابط الهدية",
      "btn.copyLink": "نسخ الرابط",
      "btn.retry": "أعد المحاولة",
      "btn.designOwn": "صمّم باقتك الخاصة",
      "btn.saveGiftImage": "حفظ الباقة كصورة",
      "btn.openGift": "افتح هديتك",
      "btn.cardOn": "مفعّلة",
      "btn.cardOff": "مخفيّة",
      "btn.preparing": "جارٍ تجهيز هديتك…",

      "aria.addCount": "عدد الورود المضافة",
      "aria.decrease": "إنقاص العدد",
      "aria.increase": "زيادة العدد",
      "aria.view": "عرض ثلاثي الأبعاد للباقة",
      "aria.tools": "أدوات العرض",
      "aria.rotRight": "تدوير يمينًا",
      "aria.rotLeft": "تدوير يسارًا",
      "aria.zoomIn": "تكبير",
      "aria.zoomOut": "تصغير",
      "aria.autoRotate": "تدوير تلقائي",
      "aria.resetView": "إعادة ضبط العرض",
      "aria.shotImg": "صورة الباقة التي صمّمتها",
      "aria.changeColorOf": "تغيير لون {type} ({color})",
      "aria.countOf": "عدد {type}",
      "aria.decreaseOf": "إنقاص عدد {type}",
      "aria.increaseOf": "زيادة عدد {type}",
      "aria.deleteOf": "حذف {type} {color} من الباقة",
      "aria.sliderFor": "{label} للوردة المحدّدة",

      "title.changeColor": "تغيير اللون",
      "title.delete": "حذف",

      "stage.badge": "باقتك:",
      "stage.flowerWord": "وردة",
      "stage.noFlowers": "لا ورود بعد",
      "stage.wrapPrefix": "تغليف",
      "stage.mix": "{flowers} · تغليف {wrap} {color}",
      "stage.pickHint": "انقر على أي وردة لتحريكها أو تغيير حجمها",
      "stage.rotateHint": "اسحب للتدوير ٣٦٠° · عجلة الفأرة أو إصبعان للتكبير",
      "stage.loading": "يُحمّل مشهد الباقة…",
      "stage.empty": "باقتك فارغة. اختَر نوع ورد ولونًا من الأعلى ثم اضغط «أضِف إلى الباقة».",
      "stage.totalChip": "{n} / {max} وردة",
      "stage.countChip": "{n} وردة",
      "stage.selectedTitle": "{type} {color} — رقم {n}",

      "modal.saveTitle": "صورة باقتك",
      "modal.saveNote": "إن لم يبدأ التنزيل تلقائيًا، اضغط على الصورة مطوّلًا في الهاتف، أو بالزر الأيمن في الكمبيوتر، ثم اختر «حفظ الصورة».",
      "modal.saveNoteDl": "اضغط «تنزيل الصورة» لحفظها على جهازك، أو انسخها لمشاركتها.",
      "modal.giftTitle": "إرسال الباقة كهدية",
      "modal.giftNote": "كل الحقول اختيارية — أرسل الباقة برسالة أو بدونها.",
      "modal.giftMsg": "رسالة الإهداء (اختيارية)",
      "modal.giftTo": "إلى (اختياري)",
      "modal.giftFrom": "من (اختياري)",
      "modal.doneTitle": "هديتك جاهزة للإرسال 💐",
      "modal.doneSub": "باقة من تصميمك، لشخص مميز في حياتك",
      "modal.copied": "تم نسخ الرابط بنجاح",

      "reveal.title": "وصلتك باقة ورد",
      "reveal.hint": "باقة مصمّمة خصّيصًا لك — يمكنك تدويرها ٣٦٠°",
      "reveal.to": "إلى {name}",
      "reveal.from": "من {name}",
      "reveal.signPrefix": "من: {name}",
      "reveal.cardTo": "إلى: {name}",

      "err.openTitle": "تعذّر فتح الهدية",
      "err.badLinkTitle": "رابط الهدية غير صحيح",
      "err.network": "تعذّر الاتصال بالخادم — تحقّق من اتصالك بالإنترنت ثم أعد المحاولة",
      "err.notFound": "لم نعثر على هذه الهدية — تأكّد من الرابط",
      "err.server": "تعذّر فتح الهدية الآن — أعد المحاولة بعد قليل",
      "err.saveGift": "تعذّر حفظ الهدية الآن — أعد المحاولة بعد قليل",
      "err.badGift": "هدية غير صالحة",
      "err.webglTitle": "تعذّر تشغيل العرض ثلاثي الأبعاد",
      "err.webglBody": "لم يتمكّن المتصفّح من تحميل محرّك الرسم أو تشغيل WebGL.",
      "err.webglHint": "جرّب إعادة تحميل الصفحة، أو افتحها في متصفّح حديث (Chrome أو Safari أو Edge) مع تفعيل تسريع الرسوم. بقية الخيارات في اللوحة تعمل.",

      "toast.max": "الحد الأقصى {n} وردة في الباقة",
      "toast.full": "الباقة ممتلئة ({n} وردة)",
      "toast.deleted": "حُذف {type} من الباقة",
      "toast.added": "أُضيف {n} {type} {color}",
      "toast.addedCapped": "أُضيف {n} {type} {color} (بلغت الباقة الحد الأقصى)",
      "toast.resetDone": "أُعيد التصميم إلى الباقة الأصلية",
      "toast.imageSaved": "تم حفظ الصورة",
      "toast.imageCopied": "نُسخت الصورة إلى الحافظة",
      "toast.copyFailed": "تعذّر النسخ — احفظ الصورة بالضغط عليها مطوّلًا",
      "toast.copyUnsupported": "النسخ غير مدعوم في هذا المتصفح — احفظ الصورة بالضغط عليها مطوّلًا",
      "toast.downloadHint": "إن لم يبدأ التنزيل، احفظ الصورة بالضغط عليها مطوّلًا",
      "toast.longPress": "احفظ الصورة بالضغط عليها مطوّلًا، أو بالزر الأيمن",
      "toast.copyManually": "انسخ الرابط يدويًا من الصندوق أعلاه",

      "stage.openingGift": "يفتح هديتك…",
      "toast.partialLink": "رابط الهدية غير مكتمل — هذه باقة افتراضية يمكنك تعديلها",
      "err.incompleteGift": "بيانات هذه الهدية غير مكتملة",
      "file.imageName": "باقتي.png",

      "flower.rose": "ورد جوري",
      "flower.rose.note": "طبقات كثيفة",
      "flower.tulip": "توليب",
      "flower.tulip.note": "كأس مغلق",
      "flower.peony": "بيوني",
      "flower.peony.note": "مكشكش وممتلئ",
      "flower.orchid": "أوركيد",
      "flower.orchid.note": "بتلات منفرشة",
      "flower.lily": "ليلي",
      "flower.lily.note": "بتلات مرتدّة",
      "flower.hydrangea": "هدرانجيا",
      "flower.hydrangea.note": "كرة أزهار صغيرة",
      "flower.sunflower": "عبّاد الشمس",
      "flower.sunflower.note": "قرص كبير",

      "shape.dome": "دائرية",
      "shape.heart": "قلب",
      "shape.tall": "طولية",
      "shape.free": "غير متماثلة",

      "wrap.cone": "مخروطي",
      "wrap.round": "مستدير",
      "wrap.square": "مربّع",
      "wrap.ruffle": "مكشكش",

      "design.classic": "كلاسيكي",
      "design.romantic": "رومانسي",
      "design.minimal": "بسيط",
      "design.floral": "أزهار",

      "decor.gyp": "جيبسوفيلا",
      "decor.gyp.hint": "زهور بيضاء دقيقة",
      "decor.euc": "أوكالبتوس",
      "decor.euc.hint": "أغصان فضّية",
      "decor.leaves": "أوراق خضراء",
      "decor.leaves.hint": "ورق عريض",

      "slider.h": "الارتفاع",
      "slider.s": "الحجم",
      "slider.r": "البُعد",
      "slider.az": "الدوران",

      "c.crimson": "أحمر قانٍ",
      "c.lightPink": "وردي فاتح",
      "c.ivory": "أبيض عاجي",
      "c.peach": "خوخي",
      "c.gold": "أصفر ذهبي",
      "c.burgundy": "عنّابي غامق",
      "c.champagne": "شمبانيا",
      "c.mauve": "موف عتيق",
      "c.nude": "نود ترابي",
      "c.red": "أحمر",
      "c.yellow": "أصفر",
      "c.pink": "وردي",
      "c.white": "أبيض",
      "c.purple": "بنفسجي",
      "c.coral": "مرجاني",
      "c.antiquePink": "وردي عتيق",
      "c.fuchsia": "فوشيا",
      "c.snowWhite": "أبيض ثلجي",
      "c.lightCoral": "مرجاني فاتح",
      "c.cream": "كريمي",
      "c.lightGreen": "أخضر فاتح",
      "c.lemon": "أصفر ليموني",
      "c.pureWhite": "أبيض نقي",
      "c.orange": "برتقالي",
      "c.paleBlue": "أزرق باهت",
      "c.powderPink": "وردي باودري",
      "c.greenWhite": "أبيض مخضرّ",
      "c.lightPurple": "بنفسجي فاتح",
      "c.antiqueGreen": "أخضر عتيق",
      "c.sunYellow": "أصفر شمسي",
      "c.darkGold": "ذهبي داكن",
      "c.lightYellow": "أصفر فاتح",
      "c.bronze": "برونزي",
      "c.kraftBeige": "كرافت بيج",
      "c.pearlWhite": "أبيض لؤلؤي",
      "c.lightGrey": "رمادي فاتح",
      "c.matteBlack": "أسود مطفي",
      "c.clear": "شفاف",
      "c.matteOlive": "زيتي مطفي",
      "c.navy": "كحلي داكن",
      "c.smokyMauve": "موف دخاني",
      "c.satinPink": "ساتان وردي",
      "c.goldPlain": "ذهبي",
      "c.silkWhite": "أبيض حريري",
      "c.beige": "بيج",
      "c.olive": "زيتي",
      "c.wine": "عنّابي"
    },

    /* ============================== English ============================== */
    en: {
      "meta.siteName": "Petala 3D",
      "meta.title": "Petala 3D · Flowers That Never Fade",
      "meta.description": "Petala 3D — Flowers That Never Fade: design a 3D flower bouquet and send it as a gift with a message and a private link, no sign-in needed.",
      "meta.ogTitle": "Petala 3D · A bouquet just arrived for you 💐",
      "meta.ogDescription": "Open the link to see the bouquet in 3D and spin it a full 360°.",

      "num.1": "1",
      "num.2": "2",
      "num.3": "3",
      "num.4": "4",
      "num.5": "5",
      "num.6": "6",
      "num.7": "7",

      "lang.switch": "Change language",
      "lang.ar": "AR",
      "lang.en": "EN",

      "app.title": "Petala 3D",
      "app.tagline": "Flowers That Never Fade.",
      "app.hint": "Pick your flowers and wrapping, and watch the bouquet come together",

      "sec.type": "Choose a flower",
      "sec.list": "Your bouquet",
      "sec.selected": "Selected flower",
      "sec.shape": "Bouquet shape",
      "sec.decor": "Greenery",
      "sec.wrap": "Wrapping",
      "sec.ribbon": "Ribbon",
      "sec.card": "Gift card",

      "label.flowerColor": "Flower colour",
      "label.wrapColor": "Wrapping colour",
      "label.ribbonColor": "Ribbon colour",
      "label.cardColor": "Card colour",
      "label.cardDesign": "Card design",
      "label.cardText": "Card message",
      "label.cardSign": "Signature (optional)",
      "label.color": "colour",
      "label.customColor": "Custom colour",
      "label.pickCustomColor": "Pick a custom colour",

      "ph.cardText": "Happy birthday",
      "ph.cardSign": "From: ...",
      "ph.giftMsg": "Write something from the heart… or leave it empty",
      "ph.giftTo": "Recipient's name",
      "ph.giftFrom": "Your name",

      "btn.add": "Add to bouquet",
      "btn.deselect": "Deselect",
      "btn.resetFlower": "Reset this flower",
      "btn.save": "Save design as image",
      "btn.gift": "Send as a gift",
      "btn.reset": "Start over",
      "btn.download": "Download image",
      "btn.copyImage": "Copy image",
      "btn.close": "Close",
      "btn.cancel": "Cancel",
      "btn.createLink": "Create gift link",
      "btn.copyLink": "Copy link",
      "btn.retry": "Try again",
      "btn.designOwn": "Design your own bouquet",
      "btn.saveGiftImage": "Save bouquet as image",
      "btn.openGift": "Open your gift",
      "btn.cardOn": "Shown",
      "btn.cardOff": "Hidden",
      "btn.preparing": "Preparing your gift…",

      "aria.addCount": "Number of flowers to add",
      "aria.decrease": "Decrease",
      "aria.increase": "Increase",
      "aria.view": "3D view of the bouquet",
      "aria.tools": "View controls",
      "aria.rotRight": "Rotate right",
      "aria.rotLeft": "Rotate left",
      "aria.zoomIn": "Zoom in",
      "aria.zoomOut": "Zoom out",
      "aria.autoRotate": "Auto-rotate",
      "aria.resetView": "Reset view",
      "aria.shotImg": "The bouquet you designed",
      "aria.changeColorOf": "Change the colour of {type} ({color})",
      "aria.countOf": "Number of {type}",
      "aria.decreaseOf": "Fewer {type}",
      "aria.increaseOf": "More {type}",
      "aria.deleteOf": "Remove {type} {color} from the bouquet",
      "aria.sliderFor": "{label} of the selected flower",

      "title.changeColor": "Change colour",
      "title.delete": "Remove",

      "stage.badge": "Your bouquet:",
      "stage.flowerWord": "flowers",
      "stage.noFlowers": "No flowers yet",
      "stage.wrapPrefix": "wrapping",
      "stage.mix": "{flowers} · {wrap} wrap · {color}",
      "stage.pickHint": "Tap any flower to move it or change its size",
      "stage.rotateHint": "Drag to spin 360° · scroll or pinch to zoom",
      "stage.loading": "Loading the bouquet…",
      "stage.empty": "Your bouquet is empty. Pick a flower and a colour above, then press “Add to bouquet”.",
      "stage.totalChip": "{n} / {max} flowers",
      "stage.countChip": "{n} flowers",
      "stage.selectedTitle": "{type} {color} — no. {n}",

      "modal.saveTitle": "Your bouquet image",
      "modal.saveNote": "If the download doesn't start, long-press the image on your phone, or right-click it on a computer, then choose “Save image”.",
      "modal.saveNoteDl": "Press “Download image” to save it to your device, or copy it to share.",
      "modal.giftTitle": "Send the bouquet as a gift",
      "modal.giftNote": "Every field is optional — send the bouquet with or without a message.",
      "modal.giftMsg": "Gift message (optional)",
      "modal.giftTo": "To (optional)",
      "modal.giftFrom": "From (optional)",
      "modal.doneTitle": "Your gift is ready to send 💐",
      "modal.doneSub": "A bouquet you designed, for someone special",
      "modal.copied": "Link copied successfully",

      "reveal.title": "A bouquet just arrived for you",
      "reveal.hint": "A bouquet made just for you — spin it a full 360°",
      "reveal.to": "To {name}",
      "reveal.from": "From {name}",
      "reveal.signPrefix": "From: {name}",
      "reveal.cardTo": "To: {name}",

      "err.openTitle": "We couldn't open this gift",
      "err.badLinkTitle": "This gift link isn't valid",
      "err.network": "Couldn't reach the server — check your connection and try again",
      "err.notFound": "We couldn't find this gift — double-check the link",
      "err.server": "Couldn't open the gift right now — please try again shortly",
      "err.saveGift": "Couldn't save the gift right now — please try again shortly",
      "err.badGift": "Invalid gift",
      "err.webglTitle": "The 3D view couldn't start",
      "err.webglBody": "Your browser couldn't load the renderer or run WebGL.",
      "err.webglHint": "Try reloading the page, or open it in a recent browser (Chrome, Safari or Edge) with hardware acceleration on. Every other option in the panel still works.",

      "toast.max": "Maximum {n} flowers per bouquet",
      "toast.full": "The bouquet is full ({n} flowers)",
      "toast.deleted": "{type} removed from the bouquet",
      "toast.added": "Added {n} × {type} {color}",
      "toast.addedCapped": "Added {n} × {type} {color} (bouquet is now full)",
      "toast.resetDone": "Design reset to the original bouquet",
      "toast.imageSaved": "Image saved",
      "toast.imageCopied": "Image copied to the clipboard",
      "toast.copyFailed": "Copy failed — long-press the image to save it",
      "toast.copyUnsupported": "Copying isn't supported in this browser — long-press the image to save it",
      "toast.downloadHint": "If the download doesn't start, long-press the image to save it",
      "toast.longPress": "Save the image by long-pressing it, or with a right-click",
      "toast.copyManually": "Copy the link manually from the box above",

      "stage.openingGift": "Opening your gift…",
      "toast.partialLink": "This gift link is incomplete — here is a default bouquet you can edit",
      "err.incompleteGift": "This gift's data is incomplete",
      "file.imageName": "my-bouquet.png",

      "flower.rose": "Rose",
      "flower.rose.note": "dense layers",
      "flower.tulip": "Tulip",
      "flower.tulip.note": "closed cup",
      "flower.peony": "Peony",
      "flower.peony.note": "ruffled and full",
      "flower.orchid": "Orchid",
      "flower.orchid.note": "spread petals",
      "flower.lily": "Lily",
      "flower.lily.note": "swept-back petals",
      "flower.hydrangea": "Hydrangea",
      "flower.hydrangea.note": "ball of small florets",
      "flower.sunflower": "Sunflower",
      "flower.sunflower.note": "large disc",

      "shape.dome": "Round",
      "shape.heart": "Heart",
      "shape.tall": "Tall",
      "shape.free": "Asymmetric",

      "wrap.cone": "Cone",
      "wrap.round": "Rounded",
      "wrap.square": "Square",
      "wrap.ruffle": "Ruffled",

      "design.classic": "Classic",
      "design.romantic": "Romantic",
      "design.minimal": "Minimal",
      "design.floral": "Floral",

      "decor.gyp": "Baby's breath",
      "decor.gyp.hint": "tiny white blooms",
      "decor.euc": "Eucalyptus",
      "decor.euc.hint": "silvery sprigs",
      "decor.leaves": "Green leaves",
      "decor.leaves.hint": "broad foliage",

      "slider.h": "Height",
      "slider.s": "Size",
      "slider.r": "Distance",
      "slider.az": "Rotation",

      "c.crimson": "Deep red",
      "c.lightPink": "Light pink",
      "c.ivory": "Ivory",
      "c.peach": "Peach",
      "c.gold": "Golden yellow",
      "c.burgundy": "Dark burgundy",
      "c.champagne": "Champagne",
      "c.mauve": "Antique mauve",
      "c.nude": "Earthy nude",
      "c.red": "Red",
      "c.yellow": "Yellow",
      "c.pink": "Pink",
      "c.white": "White",
      "c.purple": "Purple",
      "c.coral": "Coral",
      "c.antiquePink": "Antique pink",
      "c.fuchsia": "Fuchsia",
      "c.snowWhite": "Snow white",
      "c.lightCoral": "Light coral",
      "c.cream": "Cream",
      "c.lightGreen": "Light green",
      "c.lemon": "Lemon yellow",
      "c.pureWhite": "Pure white",
      "c.orange": "Orange",
      "c.paleBlue": "Pale blue",
      "c.powderPink": "Powder pink",
      "c.greenWhite": "Greenish white",
      "c.lightPurple": "Light purple",
      "c.antiqueGreen": "Antique green",
      "c.sunYellow": "Sun yellow",
      "c.darkGold": "Dark gold",
      "c.lightYellow": "Light yellow",
      "c.bronze": "Bronze",
      "c.kraftBeige": "Kraft beige",
      "c.pearlWhite": "Pearl white",
      "c.lightGrey": "Light grey",
      "c.matteBlack": "Matte black",
      "c.clear": "Clear",
      "c.matteOlive": "Matte olive",
      "c.navy": "Deep navy",
      "c.smokyMauve": "Smoky mauve",
      "c.satinPink": "Satin pink",
      "c.goldPlain": "Gold",
      "c.silkWhite": "Silk white",
      "c.beige": "Beige",
      "c.olive": "Olive",
      "c.wine": "Wine"
    }
  };

  /* اللغة المختارة: المحفوظة، ثم لغة المتصفح، ثم العربية */
  function detect() {
    var saved;
    try { saved = root.localStorage && root.localStorage.getItem("petala.lang"); } catch (e) { saved = null; }
    if (saved && SUPPORTED.indexOf(saved) >= 0) return saved;
    var nav = root.navigator || {};
    var list = nav.languages && nav.languages.length ? nav.languages : [nav.language || nav.userLanguage || ""];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i] || "").toLowerCase().split("-")[0];
      if (SUPPORTED.indexOf(code) >= 0) return code;
    }
    return FALLBACK;
  }

  function save(lang) {
    try { root.localStorage && root.localStorage.setItem("petala.lang", lang); } catch (e) { /* وضع التصفّح الخاص */ }
  }

  var current = detect();

  function t(key, vars) {
    var table = DICT[current] || DICT[FALLBACK];
    var s = table[key];
    if (s === undefined) s = DICT[FALLBACK][key];
    if (s === undefined) return key;
    if (vars) {
      s = s.replace(/\{(\w+)\}/g, function (m, k) {
        return vars[k] === undefined ? m : String(vars[k]);
      });
    }
    return s;
  }

  root.I18N = {
    supported: SUPPORTED,
    dict: DICT,
    dir: function (lang) { return DIRS[lang || current] || "rtl"; },
    locale: function (lang) { return LOCALES[lang || current] || "ar_AR"; },
    get: function () { return current; },
    set: function (lang) {
      if (SUPPORTED.indexOf(lang) < 0) return current;
      current = lang; save(lang); return current;
    },
    t: t
  };
})(window);
