/**
 * "Yangi yil sehri" boti (Cloudflare Workers, bepul).
 * Tugmalar botning o'zida ishlaydi: sanoq, bashorat, kunlik sovg'a, tabrik matni,
 * Qor Bobodan xat, viktorina va omad o'yini.
 *
 * Secrets: BOT_TOKEN, WEBHOOK_SECRET
 * D1 bazasi: binding nomi DB (ball, seriya, referal, reyting)
 * Ixtiyoriy: ADMIN_ID (statistika uchun sizning Telegram ID raqamingiz)
 */

// ===== SOZLAMALAR =====
const APP_URL = "https://elyorbekabdrimov2009-ai.github.io/archa/";
const BOT_USERNAME = "YangiYilSehri_bot"; // @ belgisiz
const BOT_LINK = "https://t.me/" + BOT_USERNAME;

const START_TEXT =
  "🎄 <b>Yangi yil sehriga xush kelibsiz!</b>\n\n" +
  "Bashorat oling, sovg'a oching, viktorinada bilimingizni sinang va Qor Bobodan xat oling ✨\n\n" +
  "Quyidagi tugmalardan birini tanlang 👇";

const HELP_TEXT =
  "ℹ️ <b>Yordam</b>\n\n" +
  "/start - bosh menyu\n" +
  "/vaqt - yangi yilgacha qancha qoldi\n" +
  "/bashorat - yangi yil bashorati\n" +
  "/sovga - kunlik sovg'a\n" +
  "/tabrik - tabrik matni\n" +
  "/viktorina - viktorina\n" +
  "/profil - ball va seriya\n" +
  "/top - reyting jadvali\n" +
  "/taklif - do'st taklif qilish\n" +
  "/id - Telegram ID raqamingiz\n" +
  "\n<b>Guruhda:</b> /viktorina - guruh viktorinasi, /top - reyting\n" +
  "<b>Istalgan chatda:</b> @" + BOT_USERNAME + " deb yozing va bashorat yoki tabrik yuboring\n\n" +
  "/app - mini ilova";

// ===== MA'LUMOTLAR =====
const PRED = [
  "2027 yilda yangi katta imkoniyat eshigingizni taqillatadi 🚪✨",
  "Bu yil kutilmagan sovg'a olasiz 🎁",
  "Do'stlaringiz soni ikki baravar oshadi 👥",
  "Sizni yangi sayohat kutmoqda ✈️",
  "Katta orzu ushaladi, sabr qiling 🌠",
  "Yil davomida sog'liq sizga yor bo'ladi 💪",
  "Yangi foydali ko'nikma o'rganasiz 📚",
  "Pul masalasida omad kulib boqadi 💰",
  "Sevimli ishingiz topiladi yoki rivojlanadi 🚀",
  "Oilangizda quvonchli xabar bo'ladi 👨‍👩‍👧",
  "Bir eski do'stingiz qaytib keladi 🤝",
  "Sizga kimdir kutilmagan yaxshilik qiladi 💌",
  "Telefoningiz galereyasi chiroyli xotiralarga to'ladi 📸",
  "Bu yil siz uchun 'ha' deb javob beradigan yil 😎",
  "Siz yaxshi niyat qilgan narsa amalga oshadi 🍀",
  "Yilning oxiriga kelib o'zingizdan faxrlanasiz 🏆",
  "Bir kun qor yog'ganda katta yangilik eshitasiz ❄️",
  "Mehr va tinchlik uyingizni to'ldiradi 🏡",
  "Hazil va kulgu har kuningizga hamroh bo'ladi 😂",
  "Yangi tanishuv hayotingizni o'zgartiradi 🌟",
];

const WISHES = [
  "Yangi yilda barcha orzularingiz ushalsin! Sog'lik, baxt va omad yor bo'lsin! 🎄",
  "2027 yil sizga quvonch, muvaffaqiyat va mehr olib kelsin! ✨",
  "Oilangiz davrasida baxtli, tinch va to'kin yil bo'lsin! 🎁",
  "Barcha niyatlaringiz qabul bo'lib, har kuningiz bayramdek o'tsin! ❄️",
  "Yangi yil dasturxoningiz to'kin, yuragingiz xotirjam, yo'lingiz ochiq bo'lsin! 🥂",
  "Eski yilning g'amlari eski yilda qolsin, yangi yil faqat yaxshi xabarlar olib kelsin! 🔔",
  "Sizga chin dildan sog'lik, omad va cheksiz quvonch tilayman! 🌟",
  "Yangi yilda har bir kuningiz kulgu va muvaffaqiyatga boy bo'lsin! 🎅",
];

const GIFTS = [
  "🎄 Bugun bitta yaqiningizga 'yaxshi ko'raman' deb yozing.",
  "❄️ Qor parchalarining hech ikkitasi bir xil emas, siz ham noyobsiz!",
  "🎁 Bugungi vazifa: do'stingizga tabrik yuboring.",
  "🌟 Tilak: bugun kuningiz kutilganidan yaxshi o'tsin.",
  "🍊 Qiziqarli fakt: mandarin yangi yil timsolidir.",
  "💌 Iqtibos: 'Eng yaxshi sovg'a bu e'tibor.'",
  "🎅 Qor Bobo sizga ko'z qisib qo'ydi 😉",
  "🎶 Bugun sevimli qo'shig'ingizni baland ovozda qo'ying!",
  "🧦 Bugungi vazifa: issiq paypoq kiying va choy iching.",
  "⭐ Tilak: orzularingiz tez ushalsin.",
  "📸 Bugun bitta chiroyli lahzani suratga oling.",
  "🍪 Fakt: zanjabilli pechenye yangi yil an'anasi.",
  "🤗 Vazifa: oilangizdan birini quchoqlang.",
  "🔔 Tilak: yangi yilda yangi imkoniyatlar!",
  "🏔 Iqtibos: 'Har katta yo'l bitta qadamdan boshlanadi.'",
  "🍵 Vazifa: bugun 1 soat telefonsiz o'tkazing.",
  "💫 Tilak: omad sizni topsin.",
  "🎈 Bugun kulgi uchun bahona toping!",
  "📚 Vazifa: yangi bitta narsa o'rganing.",
  "🥳 Iqtibos: 'Baxt bu birga bo'lish.'",
  "🎁 Bugun bir kishiga kichik sovg'a bering.",
  "🌙 Tilak: tinch va sokin tunlar!",
  "🍰 Vazifa: bugun shirinlik tayyorlang.",
  "⛄ Qorbobo yasash vaqti keldi!",
  "🔥 Iqtibos: 'Harakat qilganlar yutadi.'",
  "🎆 Fakt: salyut dastlab Xitoyda paydo bo'lgan.",
  "💝 Tilak: 2027 sizga sevinch olib kelsin.",
  "🎊 Yilning oxirgi haftasi, o'zingizni mukofotlang!",
  "🥂 Bugun 2027 ga tilak ayting!",
  "🧣 Sovuqda o'ralib kitob o'qish eng yaxshi dam.",
  "🎈 Bugun birovni kuldiring, bu eng yaxshi sovg'a.",
];

const SANTA_LINES = [
  "Men butun yil davomida sizning yaxshi ishlaringizni kuzatib turdim va juda xursand bo'ldim.",
  "Shimoldagi ustaxonamda sizga atab maxsus sovg'a tayyorlayapman.",
  "Bug'ularim sizga salom yo'lladi, ular yo'lga tayyor!",
  "Siz haqingizda ko'p yaxshi gaplar eshitdim, shunday davom eting!",
  "Qor yog'ayotgan tunda sizning derazangiz yonidan o'tib ketaman.",
];
const SANTA_END = [
  "Yangi yilda orzularingiz ushalsin!",
  "Sog'lik va omad yor bo'lsin!",
  "Har kuningiz bayramdek o'tsin!",
  "Mehribon va baxtli bo'ling!",
];

const QUIZ = [
  { q: "Qor parchasi asosan necha burchakli shaklda bo'ladi?", o: ["4", "5", "6", "8"], a: 2 },
  { q: "Suv necha daraja Selsiyda muzlaydi?", o: ["-10", "0", "10", "100"], a: 1 },
  { q: "Yer Quyosh atrofida to'liq aylanishi uchun qancha vaqt ketadi?", o: ["1 oy", "6 oy", "1 yil", "10 yil"], a: 2 },
  { q: "Janubiy qutbda (Antarktida) qaysi qush yashaydi?", o: ["Qutb boyo'g'li", "Pingvin", "Qarg'a", "Laylak"], a: 1 },
  { q: "Eng katta okean qaysi?", o: ["Atlantika", "Hind", "Tinch", "Shimoliy Muz"], a: 2 },
  { q: "Navro'z bayrami qaysi faslda nishonlanadi?", o: ["Qishda", "Bahorda", "Yozda", "Kuzda"], a: 1 },
  { q: "Qor Bobo (Santa Klaus) odatda qaysi rangdagi kiyimda tasvirlanadi?", o: ["Ko'k", "Yashil", "Qizil", "Sariq"], a: 2 },
  { q: "Yangi yil archasi qaysi turdagi daraxt?", o: ["Bargli", "Ninabargli", "Mevali", "Palma"], a: 1 },
];

// ===== YORDAMCHI =====
const TZ = 5 * 3600 * 1000; // Toshkent vaqti UTC+5
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const shareLink = (text, url) =>
  "https://t.me/share/url?url=" + encodeURIComponent(url || BOT_LINK) + "&text=" + encodeURIComponent(text);
const refLink = (uid) => BOT_LINK + "?start=ref_" + uid;
const BACK = [{ text: "🏠 Menyu", callback_data: "menu" }];

function dayKey() {
  const d = new Date(Date.now() + TZ);
  return d.getUTCFullYear() + "-" + (d.getUTCMonth() + 1) + "-" + d.getUTCDate();
}
function hash(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

const dayNum = () => Math.floor((Date.now() + TZ) / 86400000);

// ===== SAQLASH (D1 bazasi) =====
let inited = false;
async function ready(env) {
  if (!env.DB) return false;
  if (!inited) {
    await env.DB.batch([
      env.DB.prepare(
        "CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, n TEXT, pts INTEGER DEFAULT 0, streak INTEGER DEFAULT 0, best INTEGER DEFAULT 0, last INTEGER DEFAULT 0, giftDay INTEGER DEFAULT 0, joined INTEGER DEFAULT 0, ref INTEGER DEFAULT 0, refs INTEGER DEFAULT 0)"
      ),
      env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_pts ON users(pts DESC)"),
    ]);
    inited = true;
  }
  return true;
}
async function loadUser(env, from) {
  const base = { id: from.id, n: from.first_name || "", pts: 0, streak: 0, best: 0, last: 0, giftDay: 0, joined: dayNum(), ref: 0, refs: 0 };
  if (!(await ready(env))) return { u: base, fresh: true };
  const row = await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(from.id).first();
  return row ? { u: { ...base, ...row }, fresh: false } : { u: base, fresh: true };
}
async function saveUser(env, u) {
  if (!(await ready(env))) return;
  await env.DB.prepare(
    "INSERT OR REPLACE INTO users (id,n,pts,streak,best,last,giftDay,joined,ref,refs) VALUES (?,?,?,?,?,?,?,?,?,?)"
  )
    .bind(u.id, u.n || "", u.pts, u.streak, u.best, u.last, u.giftDay, u.joined, u.ref || 0, u.refs || 0)
    .run();
}
// Har bir kirishda: seriya va kunlik bonusni hisoblaydi
async function touch(env, from) {
  const { u, fresh } = await loadUser(env, from);
  u.n = from.first_name || u.n;
  const t = dayNum();
  let bonus = 0;
  if (u.last !== t) {
    u.streak = u.last === t - 1 ? u.streak + 1 : 1;
    u.best = Math.max(u.best, u.streak);
    bonus = 5 + Math.min(u.streak, 10);
    u.pts += bonus;
    u.last = t;
    await saveUser(env, u);
  }
  return { u, bonus, fresh };
}

// Do'st taklifi: /start ref_123
async function applyReferral(env, text, u) {
  try {
    const m = text.match(/^\/start(?:@\w+)?\s+ref_(\d+)/i);
    if (!m || !env.DB) return "";
    const rid = +m[1];
    if (rid === u.id) return "";
    const { u: r, fresh } = await loadUser(env, { id: rid });
    if (fresh) return "";
    r.pts += 50;
    r.refs = (r.refs || 0) + 1;
    await saveUser(env, r);
    u.ref = rid;
    u.pts += 20;
    await saveUser(env, u);
    await tg(env, "sendMessage", {
      chat_id: rid,
      text: "🎉 <b>" + esc(u.n || "Do'stingiz") + "</b> sizning havolangiz orqali qo'shildi! <b>+50 ball</b> 🎁",
      parse_mode: "HTML",
    });
    return "🎁 Taklif uchun <b>+20 ball</b>!\n";
  } catch (e) {
    return "";
  }
}

function mainMenu(uid) {
  return {
    inline_keyboard: [
      [
        { text: "⏳ Yangi yilgacha", callback_data: "cd" },
        { text: "🔮 Bashorat", callback_data: "pred" },
      ],
      [
        { text: "🎁 Kunlik sovg'a", callback_data: "gift" },
        { text: "💌 Tabrik matni", callback_data: "wish" },
      ],
      [
        { text: "🎅 Qor Bobodan xat", callback_data: "santa" },
        { text: "🎰 Omad o'yini", callback_data: "slot" },
      ],
      [
        { text: "🎯 Viktorina", callback_data: "quiz" },
        { text: "🎄 Mini ilova", web_app: { url: APP_URL } },
      ],
      [
        { text: "👤 Profilim", callback_data: "me" },
        { text: "🏆 Reyting", callback_data: "top" },
      ],
      [{ text: "👥 Do'stlarni taklif qilish (+50 ball)", callback_data: "inv" }],
      [
        { text: "🎅 Guruhda o'ynash", url: BOT_LINK + "?startgroup=true" },
        { text: "📤 Do'stlarga yuborish", url: shareLink("🎄 Yangi yil sehri! Birga o'ynaymiz, kel!", refLink(uid)) },
      ],
    ],
  };
}

const GROUP_MENU = {
  inline_keyboard: [
    [{ text: "🎄 Botni ochish", url: BOT_LINK }],
    [{ text: "📤 Do'stlarga yuborish", url: shareLink("🎄 Yangi yil sehri! Birga o'ynaymiz, kel!") }],
  ],
};

// ===== KO'RINISHLAR: kalit => { text, markup } =====
function render(key, user, u, note) {
  note = note || "";
  u = u || {};
  const name = esc((user && user.first_name) || "do'st");
  const uid = String((user && user.id) || "0");

  if (key === "menu" || key === "start") {
    return { text: START_TEXT, markup: mainMenu(uid) };
  }

  if (key === "cd") {
    const nowT = new Date(Date.now() + TZ);
    const Y = nowT.getUTCFullYear() + 1;
    const target = Date.UTC(Y, 0, 1) - TZ;
    const s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    return {
      text:
        "⏳ <b>" + Y + " yilgacha</b>\n\n<b>" + d + "</b> kun <b>" + h + "</b> soat <b>" + m +
        "</b> daqiqa <b>" + sec + "</b> soniya qoldi!\n\n🎄 Yangi yil ostonada...",
      markup: { inline_keyboard: [[{ text: "🔄 Yangilash", callback_data: "cd" }], BACK] },
    };
  }

  if (key === "pred") {
    const p = pick(PRED);
    return {
      text: "🔮 <b>2027 uchun bashoratingiz</b>\n\n" + p,
      markup: {
        inline_keyboard: [
          [{ text: "🔄 Yana bashorat", callback_data: "pred" }],
          [{ text: "📤 Ulashish", url: shareLink("🔮 Mening 2027 bashoratim: " + p) }],
          BACK,
        ],
      },
    };
  }

  if (key === "gift") {
    const g = GIFTS[hash(uid + "|" + dayKey()) % GIFTS.length];
    return {
      text: "🎁 <b>Bugungi sovg'angiz</b>\n\n" + g + "\n\n<i>Ertaga yangi sovg'a ochiladi!</i>" + note,
      markup: { inline_keyboard: [[{ text: "📤 Ulashish", url: shareLink("🎁 Bugungi sovg'am: " + g) }], BACK] },
    };
  }

  if (key === "wish") {
    const w = pick(WISHES);
    return {
      text: "💌 <b>Tabrik matni</b>\n\n<i>" + w + "</i>",
      markup: {
        inline_keyboard: [
          [{ text: "🔄 Boshqasi", callback_data: "wish" }],
          [{ text: "📤 Do'stga yuborish", url: shareLink(w) }],
          BACK,
        ],
      },
    };
  }

  if (key === "santa") {
    const letter =
      "Hurmatli <b>" + name + "</b>!\n\n" + pick(SANTA_LINES) + "\n\n" + pick(SANTA_END) + "\n\n— Qor Bobo ❄️";
    return {
      text: "🎅 <b>Qor Bobodan xat</b>\n\n" + letter,
      markup: {
        inline_keyboard: [
          [{ text: "🔄 Boshqa xat", callback_data: "santa" }],
          [{ text: "📤 Ulashish", url: shareLink("🎅 Menga Qor Bobodan xat keldi! Sen ham ol: " + BOT_LINK) }],
          BACK,
        ],
      },
    };
  }

  if (key === "inv") {
    const link = refLink(uid);
    return {
      text:
        "👥 <b>Do'stlarni taklif qiling</b>\n\n" +
        "Har bir do'stingiz uchun <b>+50 ball</b>, do'stingiz ham <b>+20 ball</b> oladi! 🎁\n\n" +
        "Sizning havolangiz:\n<code>" + link + "</code>\n\n" +
        "Taklif qilganlar: <b>" + (u.refs || 0) + "</b>",
      markup: {
        inline_keyboard: [
          [{ text: "📤 Do'stlarga yuborish", url: shareLink("🎄 Yangi yil sehriga qo'shil! Bashorat, sovg'a va o'yinlar bor 🎁", link) }],
          BACK,
        ],
      },
    };
  }

  if (key === "me") {
    return {
      text:
        "👤 <b>" + name + "</b>\n\n" +
        "⭐ Ball: <b>" + (u.pts || 0) + "</b>\n" +
        "🔥 Seriya: <b>" + (u.streak || 0) + "</b> kun (eng yaxshi: " + (u.best || 0) + ")\n" +
        "👥 Takliflar: <b>" + (u.refs || 0) + "</b>\n\n" +
        "<b>Ball qanday yig'iladi?</b>\n" +
        "• Har kuni botga kirish: +5 (seriya oshgani sayin ko'proq, eng ko'pi +15)\n" +
        "• Kunlik sovg'a: +10\n" +
        "• Viktorinada to'g'ri javob: +5\n" +
        "• Omad o'yinida yutuq: +10, jackpot: +50\n" +
        "• Do'st taklif qilish: +50\n\n" +
        "<i>Har kuni kiring, seriyani uzmang!</i>" +
        (u.nodb ? "\n\n⚠️ Saqlash ulanmagan, ball saqlanmaydi." : ""),
      markup: { inline_keyboard: [[{ text: "📤 Do'stlarga yuborish", url: shareLink("🎄 Yangi yil sehri! Ball yig'ib, birga o'ynaymiz!") }], BACK] },
    };
  }

  if (key === "quiz") {
    return renderQuestion(Math.floor(Math.random() * QUIZ.length));
  }

  if (key.indexOf("qa:") === 0) {
    const [, qi, ai] = key.split(":");
    const q = QUIZ[+qi];
    if (!q) return { text: START_TEXT, markup: mainMenu(uid) };
    const ok = +ai === q.a;
    return {
      text:
        "🎯 <b>Viktorina</b>\n\n" + q.q + "\n\n" +
        (ok ? "✅ <b>To'g'ri!</b> Barakalla! 🎉" : "❌ <b>Noto'g'ri.</b> To'g'ri javob: <b>" + q.o[q.a] + "</b>") + note,
      markup: { inline_keyboard: [[{ text: "➡️ Keyingi savol", callback_data: "quiz" }], BACK] },
    };
  }

  return { text: START_TEXT, markup: mainMenu(uid) };
}

function renderQuestion(i) {
  const q = QUIZ[i];
  const rows = [];
  for (let k = 0; k < q.o.length; k += 2) {
    rows.push(
      q.o.slice(k, k + 2).map((t, j) => ({ text: t, callback_data: "qa:" + i + ":" + (k + j) }))
    );
  }
  rows.push(BACK);
  return { text: "🎯 <b>Viktorina</b>\n\n" + q.q, markup: { inline_keyboard: rows } };
}

// ===== TELEGRAM API =====
async function tg(env, method, body) {
  const res = await fetch("https://api.telegram.org/bot" + env.BOT_TOKEN + "/" + method, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  return res.json();
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Guruh viktorinasi savoli
function groupQuestion(i) {
  const q = QUIZ[i];
  const rows = [];
  for (let k = 0; k < q.o.length; k += 2) {
    rows.push(q.o.slice(k, k + 2).map((t, j) => ({ text: t, callback_data: "gq:" + i + ":" + (k + j) })));
  }
  return {
    text: "🎯 <b>Guruh viktorinasi</b>\n\n" + q.q + "\n\n<i>Birinchi to'g'ri javob bergan +10 ball oladi!</i>",
    markup: { inline_keyboard: rows },
  };
}

// Inline rejim: istalgan chatda @bot yozilganda
async function handleInline(env, iq) {
  const uid = iq.from.id;
  const link = refLink(uid);
  const p = pick(PRED);
  const w = pick(WISHES);
  const cd = render("cd", iq.from).text;
  const join = [[{ text: "🎄 Botga qo'shilish", url: link }]];
  const results = [
    {
      type: "article", id: "pred", title: "🔮 Mening 2027 bashoratim", description: p,
      input_message_content: { message_text: "🔮 <b>Mening 2027 bashoratim</b>\n\n" + p, parse_mode: "HTML" },
      reply_markup: { inline_keyboard: [[{ text: "🔮 Sen ham bil", url: link }]] },
    },
    {
      type: "article", id: "wish", title: "💌 Tabrik matni", description: w,
      input_message_content: { message_text: "💌 " + w },
      reply_markup: { inline_keyboard: join },
    },
    {
      type: "article", id: "cd", title: "⏳ Yangi yilgacha qancha qoldi?", description: "Sanoq bilan xabar yuborish",
      input_message_content: { message_text: cd, parse_mode: "HTML" },
      reply_markup: { inline_keyboard: join },
    },
    {
      type: "article", id: "inv", title: "🎄 Yangi yil sehriga taklif", description: "Do'stlarni botga chaqirish",
      input_message_content: {
        message_text: "🎄 <b>Yangi yil sehri</b>\n\nBashorat, kunlik sovg'a, viktorina va Qor Bobodan xat! Kel, birga o'ynaymiz 🎁",
        parse_mode: "HTML",
      },
      reply_markup: { inline_keyboard: join },
    },
  ];
  return tg(env, "answerInlineQuery", { inline_query_id: iq.id, results, cache_time: 0, is_personal: true });
}

// Ball berish + ko'rinishni qaytarish
async function view(env, key, from, u) {
  let note = "";
  if (key === "top") {
    if (!(await ready(env))) {
      return { text: "🏆 Reyting hozircha ulanmagan.", markup: { inline_keyboard: [BACK] } };
    }
    const rows = (await env.DB.prepare("SELECT n, pts FROM users ORDER BY pts DESC LIMIT 10").all()).results || [];
    const rk = await env.DB.prepare("SELECT COUNT(*) + 1 AS r FROM users WHERE pts > ?").bind(u.pts).first();
    const medals = ["🥇", "🥈", "🥉"];
    const lines = rows.map((r, i) => (medals[i] || i + 1 + ".") + " " + esc((r.n || "Noma'lum").slice(0, 16)) + " - <b>" + r.pts + "</b>");
    return {
      text:
        "🏆 <b>Reyting (Top 10)</b>\n\n" + (lines.join("\n") || "Hali hech kim yo'q") +
        "\n\n📍 Sizning o'rningiz: <b>#" + (rk ? rk.r : "?") + "</b> (" + u.pts + " ball)",
      markup: {
        inline_keyboard: [
          [{ text: "🔄 Yangilash", callback_data: "top" }],
          [{ text: "👥 Do'st taklif qilish", callback_data: "inv" }],
          BACK,
        ],
      },
    };
  }
  if (key === "gift" && u.giftDay !== dayNum()) {
    u.giftDay = dayNum();
    u.pts += 10;
    note = "\n\n⭐ <b>+10 ball!</b>";
    await saveUser(env, u);
  }
  if (key.indexOf("qa:") === 0) {
    const [, qi, ai] = key.split(":");
    if (QUIZ[+qi] && +ai === QUIZ[+qi].a) {
      u.pts += 5;
      note = "\n\n⭐ <b>+5 ball!</b>";
      await saveUser(env, u);
    }
  }
  if (!env.DB) u.nodb = true;
  return render(key, from, u, note);
}

const COMMANDS = {
  "/top": "top",
  "/taklif": "inv",
  "/profil": "me",
  "/vaqt": "cd",
  "/bashorat": "pred",
  "/sovga": "gift",
  "/tabrik": "wish",
  "/xat": "santa",
  "/viktorina": "quiz",
};

async function handleMessage(env, msg) {
  const chat = msg.chat;
  const text = (msg.text || "").trim();
  const cmd = text.split(/[\s@]/)[0].toLowerCase();

  if (chat.type !== "private") {
    if (cmd === "/start" || cmd === "/play") {
      await tg(env, "sendMessage", {
        chat_id: chat.id,
        text:
          "🎄 <b>Yangi yil sehri</b>\n\n/viktorina - guruh viktorinasi (kim birinchi, shu yutadi)\n/top - reyting\n\nQolgan o'yinlar uchun botga o'ting 👇",
        parse_mode: "HTML",
        reply_markup: GROUP_MENU,
      });
    } else if (cmd === "/viktorina") {
      const g = groupQuestion(Math.floor(Math.random() * QUIZ.length));
      await tg(env, "sendMessage", { chat_id: chat.id, text: g.text, parse_mode: "HTML", reply_markup: g.markup });
    } else if (cmd === "/top" && msg.from) {
      const { u } = await touch(env, msg.from);
      const v = await view(env, "top", msg.from, u);
      await tg(env, "sendMessage", { chat_id: chat.id, text: v.text, parse_mode: "HTML", reply_markup: GROUP_MENU });
    }
    return;
  }

  if (cmd === "/help") {
    return tg(env, "sendMessage", { chat_id: chat.id, text: HELP_TEXT, parse_mode: "HTML" });
  }
  if (cmd === "/app") {
    return tg(env, "sendMessage", {
      chat_id: chat.id,
      text: "Mini ilovani ochish 👇",
      reply_markup: { inline_keyboard: [[{ text: "🎄 Ochish", web_app: { url: APP_URL } }]] },
    });
  }
  const { u, bonus, fresh } = await touch(env, msg.from);
  if (cmd === "/id") {
    return tg(env, "sendMessage", { chat_id: chat.id, text: "Sizning ID: <code>" + msg.from.id + "</code>", parse_mode: "HTML" });
  }
  if (cmd === "/stat") {
    if (!env.ADMIN_ID || String(msg.from.id) !== String(env.ADMIN_ID)) return;
    let t = "📊 Statistika ulanmagan.";
    if (await ready(env)) {
      const c = await env.DB.prepare("SELECT COUNT(*) AS c, SUM(last = ?) AS a, SUM(refs) AS r, SUM(pts) AS p FROM users").bind(dayNum()).first();
      t = "📊 <b>Statistika</b>\n\n👥 Jami foydalanuvchi: <b>" + c.c + "</b>\n🟢 Bugun faol: <b>" + (c.a || 0) + "</b>\n🤝 Takliflar: <b>" + (c.r || 0) + "</b>\n⭐ Jami ball: <b>" + (c.p || 0) + "</b>";
    }
    return tg(env, "sendMessage", { chat_id: chat.id, text: t, parse_mode: "HTML" });
  }
  let refNote = "";
  if (fresh && cmd === "/start") refNote = await applyReferral(env, text, u);
  if (COMMANDS[cmd]) {
    const v = await view(env, COMMANDS[cmd], msg.from, u);
    return tg(env, "sendMessage", { chat_id: chat.id, text: v.text, parse_mode: "HTML", reply_markup: v.markup });
  }

  const intro =
    cmd === "/start"
      ? "Salom, <b>" + esc((msg.from && msg.from.first_name) || "do'st") + "</b>! 👋\n" +
        (bonus ? "🔥 Seriya: <b>" + u.streak + "</b> kun, <b>+" + bonus + "</b> ball!\n" : "") + refNote + "\n"
      : "";
  return tg(env, "sendMessage", {
    chat_id: chat.id,
    text: intro + START_TEXT,
    parse_mode: "HTML",
    reply_markup: mainMenu(msg.from.id),
  });
}

async function handleCallback(env, cq) {
  const data = cq.data || "";
  const { u, bonus } = await touch(env, cq.from);
  let toast = bonus ? "🔥 Seriya: " + u.streak + " kun! +" + bonus + " ball" : undefined;

  // Guruh viktorinasi: gq:savol:javob
  let gq = null;
  if (data.indexOf("gq:") === 0) {
    const [, qi, ai] = data.split(":");
    const q = QUIZ[+qi];
    if (q) {
      gq = { q, i: +qi, ok: +ai === q.a };
      if (!gq.ok) toast = "❌ Noto'g'ri! Yana urinib ko'ring";
    }
  }

  await tg(env, "answerCallbackQuery", { callback_query_id: cq.id, ...(toast ? { text: toast } : {}) });
  const msg = cq.message;
  if (!msg) return;

  if (gq) {
    if (!gq.ok) return;
    u.pts += 10;
    await saveUser(env, u);
    return tg(env, "editMessageText", {
      chat_id: msg.chat.id,
      message_id: msg.message_id,
      text:
        "🎯 <b>Guruh viktorinasi</b>\n\n" + gq.q.q + "\n\n✅ To'g'ri javob: <b>" + gq.q.o[gq.q.a] + "</b>\n🏆 <b>" +
        esc(cq.from.first_name || "Noma'lum") + "</b> birinchi bo'ldi! <b>+10 ball</b>",
      parse_mode: "HTML",
      reply_markup: { inline_keyboard: [[{ text: "➡️ Keyingi savol", callback_data: "gqn" }]] },
    });
  }
  if (data === "gqn") {
    const g = groupQuestion(Math.floor(Math.random() * QUIZ.length));
    return tg(env, "editMessageText", {
      chat_id: msg.chat.id, message_id: msg.message_id, text: g.text, parse_mode: "HTML", reply_markup: g.markup,
    });
  }

  // Omad o'yini: animatsiyali "slot" yuboriladi
  if (data === "slot") {
    const r = await tg(env, "sendDice", { chat_id: msg.chat.id, emoji: "🎰" });
    const val = r && r.result && r.result.dice ? r.result.dice.value : 0;
    await sleep(env.DICE_WAIT_MS !== undefined ? +env.DICE_WAIT_MS : 3800);
    let text;
    if (val === 64) {
      text = "🎉🎉 <b>JACKPOT 777!</b> Siz juda omadlisiz! 2027 sizniki! 🏆\n\n⭐ <b>+50 ball!</b>";
      u.pts += 50;
      await saveUser(env, u);
    } else if (val === 1 || val === 22 || val === 43) {
      text = "🎊 <b>Yutdingiz!</b> Uch xil bir xil chiqdi! 🍀\n\n⭐ <b>+10 ball!</b>";
      u.pts += 10;
      await saveUser(env, u);
    } else text = "😅 Bu safar omad kulib boqmadi. Yana urinib ko'ring!";
    return tg(env, "sendMessage", {
      chat_id: msg.chat.id,
      text,
      parse_mode: "HTML",
      reply_markup: { inline_keyboard: [[{ text: "🎰 Yana aylantirish", callback_data: "slot" }], BACK] },
    });
  }

  const v = await view(env, data, cq.from, u);
  return tg(env, "editMessageText", {
    chat_id: msg.chat.id,
    message_id: msg.message_id,
    text: v.text,
    parse_mode: "HTML",
    reply_markup: v.markup,
  });
}

// ===== WORKER KIRISH NUQTASI =====
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Bir marta: brauzerda  .../setup  ni oching
    if (url.pathname === "/setup") {
      const r = await tg(env, "setWebhook", {
        url: url.origin + "/webhook",
        secret_token: env.WEBHOOK_SECRET,
        allowed_updates: ["message", "callback_query", "inline_query"],
      });
      await tg(env, "setMyCommands", {
        commands: [
          { command: "start", description: "Bosh menyu" },
          { command: "vaqt", description: "Yangi yilgacha qancha qoldi" },
          { command: "bashorat", description: "Yangi yil bashorati" },
          { command: "sovga", description: "Kunlik sovg'a" },
          { command: "tabrik", description: "Tabrik matni" },
          { command: "viktorina", description: "Viktorina" },
          { command: "profil", description: "Ball va seriya" },
          { command: "top", description: "Reyting jadvali" },
          { command: "taklif", description: "Do'st taklif qilish" },
          { command: "app", description: "Mini ilova" },
          { command: "help", description: "Yordam" },
        ],
      });
      await tg(env, "setMyCommands", {
        scope: { type: "all_group_chats" },
        commands: [
          { command: "viktorina", description: "Guruh viktorinasi" },
          { command: "top", description: "Reyting jadvali" },
          { command: "start", description: "Bot haqida" },
        ],
      });
      return new Response(JSON.stringify(r, null, 2), { headers: { "content-type": "application/json" } });
    }

    if (url.pathname === "/webhook" && request.method === "POST") {
      if (request.headers.get("X-Telegram-Bot-Api-Secret-Token") !== env.WEBHOOK_SECRET) {
        return new Response("forbidden", { status: 403 });
      }
      try {
        const u = await request.json();
        if (u.callback_query) await handleCallback(env, u.callback_query);
        else if (u.inline_query) await handleInline(env, u.inline_query);
        else if (u.message) await handleMessage(env, u.message);
      } catch (e) {
        console.log("xato:", e && e.message);
      }
      return new Response("ok");
    }

    return new Response("Yangi yil sehri boti ishlayapti 🎄");
  },
};
