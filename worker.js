const CHAT_HTML = `<!DOCTYPE html>
<html lang="ps" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Turab Erfan</title>
  <link rel="manifest" href="/manifest.webmanifest" />
  <meta name="theme-color" content="#0f172a" />
  <link rel="icon" type="image/png" href="/icon-192.png" />
  <link rel="apple-touch-icon" href="/icon-192.png" />
  <style>
    :root {
      --bg: #f7f8fc;
      --surface: #ffffff;
      --surface-soft: #f3f4f6;
      --text: #111827;
      --muted: #6b7280;
      --border: #e5e7eb;
      --accent: #3b82f6;
      --user-bg: #4f46e5;
      --user-text: #ffffff;
    }
    body.dark {
      --bg: #0f172a;
      --surface: #1e293b;
      --surface-soft: #273549;
      --text: #f8fafc;
      --muted: #94a3b8;
      --border: #334155;
      --accent: #3b82f6;
      --user-bg: #4f46e5;
      --user-text: #ffffff;
    }
    * { box-sizing: border-box; font-family: Tahoma, Arial, sans-serif; }
    html, body {
      margin: 0;
      background: #0f172a;
      color: var(--text);
      display: flex;
      flex-direction: column;
      height: 100dvh;
      overflow: hidden;
      overscroll-behavior: none;
      transition: background 0.2s ease, color 0.2s ease;
    }
    body.app-ready {
      background: var(--bg);
    }
    header {
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      padding: 12px 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      flex-shrink: 0;
    }
    .header-info { flex: 1; min-width: 0; }
    .header-title { font-weight: bold; font-size: 16px; color: var(--text); }
    .header-sub { font-size: 12px; color: var(--muted); margin-top: 2px; }
    .header-controls { display: flex; align-items: center; gap: 8px; }
    select.lang-select {
      background: var(--surface-soft);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 6px 10px;
      font-size: 13px;
      outline: none;
    }
    .refresh-btn {
      height: 38px;
      padding: 0 11px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--surface-soft);
      color: var(--text);
      font-size: 12px;
      font-weight: bold;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      white-space: nowrap;
    }
    .menu-btn {
      width: 38px;
      height: 38px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      font-size: 18px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    #chat {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
      overscroll-behavior: contain;
      touch-action: pan-y;
      overflow-anchor: auto;
      padding: 18px 16px 32px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    #welcome {
      margin: auto;
      width: 100%;
      max-width: 460px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding: 8px 4px;
    }
    .orb {
      width: 112px;
      height: 112px;
      border-radius: 50%;
      background: radial-gradient(circle at 32% 28%, #8b9cf8 0%, #4f46e5 55%, #1e1b4b 100%);
      box-shadow: 0 14px 32px rgba(79, 70, 229, 0.25);
      margin-bottom: 16px;
    }
    .brand-name {
      font-size: 26px;
      font-weight: bold;
      color: #2563eb;
      margin-bottom: 8px;
    }
    body.dark .brand-name { color: #60a5fa; }
    .welcome-sub {
      font-size: 13px;
      color: var(--muted);
      line-height: 1.65;
      margin-bottom: 18px;
    }
    .suggestions {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .suggestion-btn {
      width: 100%;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 13px 16px;
      font-size: 14px;
      color: var(--text);
      cursor: pointer;
      text-align: center;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.03);
      transition: background 0.15s ease;
    }
    .suggestion-btn:hover { background: var(--surface-soft); }
    .msg {
      max-width: 88%;
      padding: 11px 15px;
      border-radius: 16px;
      line-height: 1.7;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      word-break: break-word;
      font-size: 14px;
      flex-shrink: 0;
    }
    .user {
      align-self: flex-start;
      background: var(--user-bg);
      color: var(--user-text);
      border-bottom-right-radius: 4px;
    }
    .bot {
      align-self: flex-end;
      background: var(--surface);
      color: var(--text);
      border: 1px solid var(--border);
      border-bottom-left-radius: 4px;
    }
    .preview-img {
      max-width: 240px;
      width: 100%;
      border-radius: 10px;
      display: block;
      margin-bottom: 8px;
    }
    .attachment-bar {
      padding: 0 16px 6px;
      display: none;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      font-size: 12px;
      flex-shrink: 0;
    }
    .attachment-bar.active { display: flex; }
    .attach-chip {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 4px 10px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .attach-chip button {
      border: none;
      background: transparent;
      color: #ef4444;
      cursor: pointer;
      font-weight: bold;
    }
    .input-wrap {
      background: var(--bg);
      padding: 10px 14px 34px;
      flex-shrink: 0;
    }
    .tool-row {
      display: flex;
      gap: 8px;
      margin-bottom: 10px;
      overflow-x: auto;
      padding-bottom: 2px;
    }
    .tool-btn {
      background: var(--surface);
      border: 1px solid var(--border);
      color: var(--text);
      border-radius: 12px;
      padding: 6px 10px;
      font-size: 12px;
      cursor: pointer;
      white-space: nowrap;
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    .tool-btn.active-call {
      background: #dc2626;
      color: #ffffff;
      border-color: #dc2626;
    }
    form {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 24px;
      padding: 6px 8px 6px 14px;
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 6px;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.04);
    }
    input[type="text"] {
      flex: 1;
      border: none;
      outline: none;
      background: transparent;
      font-size: 14px;
      color: var(--text);
      padding: 6px 4px;
    }
    button.send {
      width: 42px;
      height: 42px;
      border-radius: 50%;
      background: var(--accent);
      color: #ffffff;
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      flex-shrink: 0;
    }
    .drawer-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.45);
      display: none;
      z-index: 40;
    }
    .drawer-backdrop.open { display: block; }
    aside.drawer {
      position: fixed;
      top: 0;
      right: -305px;
      width: 290px;
      max-width: 85vw;
      height: 100dvh;
      background: var(--surface);
      border-left: 1px solid var(--border);
      z-index: 50;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 18px 14px 38px;
      transition: right 0.22s ease;
    }
    aside.drawer.open { right: 0; }
    .drawer-brand {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 20px;
      font-weight: bold;
      color: #2563eb;
      padding: 4px 6px 16px;
    }
    body.dark .drawer-brand { color: #60a5fa; }
    .drawer-spark {
      width: 30px;
      height: 30px;
      border-radius: 10px;
      background: linear-gradient(135deg, #38bdf8, #4f46e5);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
    }
    .nav-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .nav-item {
      width: 100%;
      border: none;
      background: transparent;
      color: var(--text);
      padding: 11px 14px;
      border-radius: 14px;
      font-size: 14px;
      font-weight: bold;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      gap: 10px;
      cursor: pointer;
      text-align: right;
    }
    .nav-item.active {
      background: rgba(59, 130, 246, 0.12);
      color: #2563eb;
    }
    body.dark .nav-item.active {
      background: rgba(59, 130, 246, 0.22);
      color: #93c5fd;
    }
    .support-btn {
      margin-top: 12px;
      width: 100%;
      border: 1px solid #bbf7d0;
      background: #dcfce7;
      color: #166534;
      padding: 12px 14px;
      border-radius: 14px;
      font-size: 13px;
      font-weight: bold;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      gap: 8px;
      cursor: pointer;
      text-decoration: none;
    }
    body.dark .support-btn {
      background: rgba(22, 163, 74, 0.2);
      border-color: rgba(34, 197, 94, 0.4);
      color: #86efac;
    }
    .drawer-footer {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      padding-top: 12px;
      margin-bottom: 22px;
      border-top: 1px solid var(--border);
    }
    .foot-btn {
      background: var(--surface-soft);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 11px 8px;
      font-size: 13px;
      font-weight: bold;
      cursor: pointer;
    }
    #brandSplash {
      position: fixed;
      inset: 0;
      background: #0f172a;
      color: #f8fafc;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 24px;
      transition: opacity 0.25s ease;
    }
    #brandSplash.hide {
      opacity: 0;
      pointer-events: none;
    }
    #brandSplash .orb {
      width: 124px;
      height: 124px;
      margin-bottom: 18px;
    }
    #brandSplash .brand-name {
      color: #60a5fa;
      font-size: 28px;
      margin-bottom: 10px;
    }
    #brandSplash .welcome-sub {
      color: #cbd5e1;
      max-width: 340px;
      margin-bottom: 0;
    }
  </style>
</head>
<body>
  <div id="brandSplash">
    <div class="orb"></div>
    <div class="brand-name">Turab Erfan</div>
    <div class="welcome-sub">له محترم ښاغلي انجنیر توراب عرفان سره خبرې وکړئ. لاندې یو مثال وټاکئ یا خپله پوښتنه ولیکئ.</div>
  </div>

  <header>
    <div class="header-info">
      <div id="pageTitle" class="header-title">چټ</div>
      <div id="pageSub" class="header-sub">له محترم ښاغلي انجنیر توراب عرفان سره خبرې وکړئ</div>
    </div>
    <div class="header-controls">
      <select id="translateLang" class="lang-select" style="display:none;">
        <option value="پښتو">پښتو</option>
        <option value="دری">دری</option>
        <option value="انګلیسي">انګلیسي</option>
        <option value="عربي">عربي</option>
        <option value="اردو">اردو</option>
      </select>
      <button class="refresh-btn" type="button" onclick="refreshPageNow()" aria-label="ریفرش">↻ ریفرش</button>
      <button class="menu-btn" type="button" onclick="toggleDrawer(true)" aria-label="مینو">☰</button>
    </div>
  </header>

  <div id="chat"></div>
  <div id="attachmentBar" class="attachment-bar"></div>

  <div class="input-wrap">
    <div class="tool-row">
      <button class="tool-btn" type="button" onclick="document.getElementById('imageFileInput').click()">🖼️ عکس اپلوډ</button>
      <button class="tool-btn" type="button" onclick="document.getElementById('audioFileInput').click()">🎵 وایس/فایل ژباړه</button>
      <button id="callBtn" class="tool-btn" type="button" onclick="toggleVoiceCall()">📞 زنګ / خبرې</button>
    </div>

    <input id="imageFileInput" type="file" accept="image/*" style="display:none;" onchange="handleImageSelected(event)" />
    <input id="audioFileInput" type="file" accept="audio/*,.txt,.md,.json,.csv" style="display:none;" onchange="handleAudioOrFileSelected(event)" />

    <form id="chatForm">
      <input id="msgInput" type="text" placeholder="خپله پوښتنه ولیکئ..." autocomplete="off" />
      <button class="send" type="submit" aria-label="لېږل">➤</button>
    </form>
  </div>

  <div id="drawerBackdrop" class="drawer-backdrop" onclick="toggleDrawer(false)"></div>
  <aside id="drawer" class="drawer">
    <div>
      <div class="drawer-brand">
        <span>Turab Erfan</span>
        <span class="drawer-spark">✦</span>
      </div>
      <div class="nav-list">
        <button id="nav-chat" class="nav-item active" type="button" onclick="switchMode('chat')">💬 <span>چټ</span></button>
        <button id="nav-translate" class="nav-item" type="button" onclick="switchMode('translate')">🌐 <span>ژباړه</span></button>
        <button id="nav-write" class="nav-item" type="button" onclick="switchMode('write')">✍️ <span>لیکل</span></button>
        <button id="nav-image" class="nav-item" type="button" onclick="switchMode('image')">🎨 <span>انځور</span></button>
        <button id="nav-qa" class="nav-item" type="button" onclick="switchMode('qa')">🧠 <span>پوښتنې او ځوابونه</span></button>
      </div>

      <a class="support-btn" href="https://wa.me/93777179674" target="_blank" rel="noopener noreferrer">
        📞 <span>له سپورټ ټیم سره رابطه (0093777179674)</span>
      </a>
    </div>

    <div class="drawer-footer">
      <button class="foot-btn" type="button" onclick="clearCurrentMode()">🗑️ پاکول</button>
      <button class="foot-btn" type="button" onclick="toggleTheme()">◐ رنګ</button>
    </div>
  </aside>

  <script>
    const STORAGE_KEY = "turab_erfan_ai_saved_histories_v1";
    const THEME_KEY = "turab_erfan_ai_theme_v1";
    const OFFLINE_CACHE_NAME = "turab-erfan-ai-offline-v1";

    const MODES = {
      chat: {
        title: "چټ",
        sub: "له محترم ښاغلي انجنیر توراب عرفان سره خبرې وکړئ",
        welcomeSub: "له محترم ښاغلي انجنیر توراب عرفان سره خبرې وکړئ. لاندې یو مثال وټاکئ یا خپله پوښتنه ولیکئ.",
        placeholder: "خپله پوښتنه ولیکئ...",
        showLang: false,
        suggestions: [
          "سلامونه، څنګه یی؟",
          "د ژوند د بریا لپاره درې مهمې لارې کومې دي؟",
          "د افغانستان په اړه لنډ معلومات راکړه"
        ]
      },
      translate: {
        title: "ژباړه",
        sub: "په هره ژبه ژباړه",
        welcomeSub: "په هره ژبه ژباړه. لاندې یو مثال وټاکئ یا خپله پوښتنه ولیکئ.",
        placeholder: "هغه متن ولیکئ چې ژباړل یې غواړئ...",
        showLang: true,
        suggestions: [
          "زه جهاد ته ځم",
          "Hello, how are you today?",
          "زه خروار ولسوالي ته ځم"
        ]
      },
      write: {
        title: "لیکل",
        sub: "مقاله، لیک، شعر او نور",
        welcomeSub: "مقاله، لیک، شعر او نور. لاندې یو مثال وټاکئ یا خپله پوښتنه ولیکئ.",
        placeholder: "څه ولیکم؟",
        showLang: false,
        suggestions: [
          "د زرمت په اړه مقاله ولیکه",
          "د یو شرکت په اړه رسمي ایمیل ولیکه",
          "د سوشل مدیا په اړه دقیق معلومات"
        ]
      },
      image: {
        title: "انځور",
        sub: "د AI په مرسته انځور جوړول",
        welcomeSub: "د AI په مرسته انځور جوړول. لاندې یو مثال وټاکئ یا خپله پوښتنه ولیکئ.",
        placeholder: "هغه انځور تشریح کړئ چې غواړئ...",
        showLang: false,
        suggestions: [
          "د امیر المومنین ملا محمد عمر مجاهد رحمه الله عکس",
          "د افغانستان غرنۍ سیمې عکس",
          "د زرمت ولسوالۍ ښایسته عکس"
        ]
      },
      qa: {
        title: "پوښتنې او ځوابونه",
        sub: "د هر موضوع په اړه چټک ځوابونه",
        welcomeSub: "د هر موضوع په اړه چټک ځوابونه. لاندې یو مثال وټاکئ یا خپله پوښتنه ولیکئ.",
        placeholder: "پوښتنه وکړئ...",
        showLang: false,
        suggestions: [
          "د اسلام څو بناوې دي؟",
          "د افغانستان اسلامي امارت کله رامنځته شو؟",
          "افغانستان څو ولایتونه لري؟",
          "افغانستان څومره مساحت لري؟"
        ]
      }
    };

    let currentMode = "chat";
    let pendingImage = null;
    let pendingFileSummary = "";
    let callActive = false;
    let recognition = null;
    let startTouchY = 0;

    function revealAppAfterLoad() {
      document.body.classList.add("app-ready");
      const sp = document.getElementById("brandSplash");
      if (!sp) return;
      setTimeout(() => {
        sp.classList.add("hide");
        setTimeout(() => sp.remove(), 260);
      }, 350);
    }

    function loadSavedHistories() {
      const empty = { chat: [], translate: [], write: [], image: [], qa: [] };
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return empty;
        const parsed = JSON.parse(raw);
        return {
          chat: Array.isArray(parsed.chat) ? parsed.chat : [],
          translate: Array.isArray(parsed.translate) ? parsed.translate : [],
          write: Array.isArray(parsed.write) ? parsed.write : [],
          image: Array.isArray(parsed.image) ? parsed.image : [],
          qa: Array.isArray(parsed.qa) ? parsed.qa : []
        };
      } catch (_) {
        return empty;
      }
    }

    const histories = loadSavedHistories();

    function saveHistories() {
      try {
        const lightweight = {};
        Object.keys(histories).forEach((k) => {
          lightweight[k] = histories[k].slice(-60).map((item) => ({
            text: String(item.text || "").slice(0, 6000),
            role: item.role,
            imageUrl: item.imageUrl && item.imageUrl.length < 2000 ? item.imageUrl : ""
          }));
        });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(lightweight));
      } catch (_) {}
    }

    const chatEl = document.getElementById("chat");
    const formEl = document.getElementById("chatForm");
    const inputEl = document.getElementById("msgInput");
    const pageTitleEl = document.getElementById("pageTitle");
    const pageSubEl = document.getElementById("pageSub");
    const langSelectEl = document.getElementById("translateLang");
    const drawerEl = document.getElementById("drawer");
    const backdropEl = document.getElementById("drawerBackdrop");
    const attachBarEl = document.getElementById("attachmentBar");
    const callBtnEl = document.getElementById("callBtn");

    function refreshPageNow() {
      if (navigator.onLine === false) {
        window.location.reload();
        return;
      }
      if ("caches" in window) {
        caches.keys().then((keys) => {
          keys.forEach((k) => caches.delete(k));
        }).finally(() => window.location.reload());
      } else {
        window.location.reload();
      }
    }

    function scrollAllLinesToBottom() {
      const goDown = () => {
        chatEl.scrollTop = Math.max(0, chatEl.scrollHeight - chatEl.clientHeight);
      };
      goDown();
      requestAnimationFrame(() => {
        goDown();
        setTimeout(goDown, 60);
        setTimeout(goDown, 180);
      });
    }

    chatEl.addEventListener("touchstart", (e) => {
      if (e.touches && e.touches.length) {
        startTouchY = e.touches[0].clientY;
      }
    }, { passive: true });

    chatEl.addEventListener("touchmove", (e) => {
      if (!e.touches || !e.touches.length) return;
      const curY = e.touches[0].clientY;
      const dy = curY - startTouchY;
      if (dy > 0 && chatEl.scrollTop <= 0) {
        e.preventDefault();
      }
      if (dy < 0 && chatEl.scrollTop + chatEl.clientHeight >= chatEl.scrollHeight - 1) {
        e.preventDefault();
      }
    }, { passive: false });

    document.addEventListener("touchmove", (e) => {
      if (!chatEl.contains(e.target)) {
        e.preventDefault();
      }
    }, { passive: false });

    function toggleDrawer(open) {
      drawerEl.classList.toggle("open", open);
      backdropEl.classList.toggle("open", open);
    }

    function toggleTheme() {
      document.body.classList.toggle("dark");
      try {
        localStorage.setItem(THEME_KEY, document.body.classList.contains("dark") ? "dark" : "light");
      } catch (_) {}
    }

    function renderAttachmentBar() {
      attachBarEl.innerHTML = "";
      let hasItem = false;

      if (pendingImage) {
        hasItem = true;
        const chip = document.createElement("div");
        chip.className = "attach-chip";
        chip.innerHTML = '<span>🖼️ ' + pendingImage.name + '</span>';
        const rm = document.createElement("button");
        rm.type = "button";
        rm.textContent = "×";
        rm.onclick = () => { pendingImage = null; renderAttachmentBar(); };
        chip.appendChild(rm);
        attachBarEl.appendChild(chip);
      }

      if (pendingFileSummary) {
        hasItem = true;
        const chip = document.createElement("div");
        chip.className = "attach-chip";
        chip.innerHTML = '<span>🎵 فایل: ' + pendingFileSummary.slice(0, 28) + '...</span>';
        const rm = document.createElement("button");
        rm.type = "button";
        rm.textContent = "×";
        rm.onclick = () => { pendingFileSummary = ""; renderAttachmentBar(); };
        chip.appendChild(rm);
        attachBarEl.appendChild(chip);
      }

      attachBarEl.classList.toggle("active", hasItem);
    }

    function handleImageSelected(e) {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        pendingImage = {
          name: file.name,
          dataUrl: reader.result,
          mimeType: file.type || "image/jpeg"
        };
        renderAttachmentBar();
      };
      reader.readAsDataURL(file);
      e.target.value = "";
    }

    async function handleAudioOrFileSelected(e) {
      const file = e.target.files?.[0];
      if (!file) return;

      if (file.type.startsWith("audio/")) {
        pendingFileSummary = \`غږیز فایل (\${file.name}) اپلوډ شو. مهرباني وکړئ په غږ کې ویل شوی مطلب د \${langSelectEl.value || "پښتو"} ژبې لپاره تشریح او وژباړئ.\`;
        renderAttachmentBar();
        if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
          addMessage("غږیز فایل وټاکل شو. که غواړئ ژوندی غږ واورېدل شي، د «زنګ / خبرې» تڼۍ ووهئ یا متن ولیکئ.", "bot");
        }
      } else {
        const text = await file.text();
        pendingFileSummary = \`د فایل (\${file.name}) منځپانګه د \${langSelectEl.value || "پښتو"} ژبې ژباړې/مطلب لپاره:\\n\${text.slice(0, 2500)}\`;
        renderAttachmentBar();
      }
      e.target.value = "";
    }

    function speakText(text) {
      if (!("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "ps-AF";
      window.speechSynthesis.speak(utter);
    }

    function toggleVoiceCall() {
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec) {
        addMessage("ستاسو براوزر د ژوندي غږیز زنګ تشخيص ملاتړ نه کوي؛ د غږیز فایل اپلوډ یا متن وکاروئ.", "bot");
        return;
      }

      if (!callActive) {
        callActive = true;
        callBtnEl.classList.add("active-call");
        callBtnEl.textContent = "📴 زنګ بندول";
        recognition = new SpeechRec();
        recognition.lang = "ps-AF";
        recognition.interimResults = false;
        recognition.onresult = async (event) => {
          const spoken = event.results?.[0]?.[0]?.transcript || "";
          if (spoken.trim()) {
            await sendMessageText(spoken.trim(), true);
          }
        };
        recognition.onend = () => {
          if (callActive) {
            try { recognition.start(); } catch (_) {}
          }
        };
        try { recognition.start(); } catch (_) {}
      } else {
        callActive = false;
        callBtnEl.classList.remove("active-call");
        callBtnEl.textContent = "📞 زنګ / خبرې";
        if (recognition) {
          try { recognition.stop(); } catch (_) {}
        }
        if ("speechSynthesis" in window) {
          window.speechSynthesis.cancel();
        }
      }
    }

    function renderWelcome(cfg) {
      const wrap = document.createElement("div");
      wrap.id = "welcome";

      const orb = document.createElement("div");
      orb.className = "orb";

      const brand = document.createElement("div");
      brand.className = "brand-name";
      brand.textContent = "Turab Erfan";

      const sub = document.createElement("div");
      sub.className = "welcome-sub";
      sub.textContent = cfg.welcomeSub;

      const list = document.createElement("div");
      list.className = "suggestions";

      cfg.suggestions.forEach((s) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "suggestion-btn";
        btn.textContent = s;
        btn.onclick = () => sendMessageText(s);
        list.appendChild(btn);
      });

      wrap.append(orb, brand, sub, list);
      chatEl.appendChild(wrap);
    }

    function createBubble(text, role, imgUrl = "") {
      const box = document.createElement("div");
      box.className = "msg " + role;
      if (imgUrl) {
        const img = document.createElement("img");
        img.src = imgUrl;
        img.className = "preview-img";
        img.onload = () => scrollAllLinesToBottom();
        box.appendChild(img);
      }
      if (text) {
        const txt = document.createElement("div");
        txt.textContent = text;
        box.appendChild(txt);
      }
      return box;
    }

    function addMessage(text, role, imgUrl = "") {
      const w = document.getElementById("welcome");
      if (w) w.remove();
      histories[currentMode].push({ text, role, imageUrl: imgUrl });
      saveHistories();
      chatEl.appendChild(createBubble(text, role, imgUrl));
      scrollAllLinesToBottom();
    }

    function renderModeView() {
      const cfg = MODES[currentMode];
      pageTitleEl.textContent = cfg.title;
      pageSubEl.textContent = cfg.sub;
      inputEl.placeholder = cfg.placeholder;
      langSelectEl.style.display = cfg.showLang ? "inline-block" : "none";

      Object.keys(MODES).forEach((m) => {
        const navBtn = document.getElementById("nav-" + m);
        if (navBtn) navBtn.classList.toggle("active", m === currentMode);
      });

      chatEl.innerHTML = "";
      const items = histories[currentMode];
      if (!items.length) {
        renderWelcome(cfg);
      } else {
        items.forEach((item) => {
          chatEl.appendChild(createBubble(item.text, item.role, item.imageUrl || item.imgUrl || ""));
        });
        scrollAllLinesToBottom();
      }
    }

    function switchMode(mode) {
      if (!MODES[mode]) return;
      currentMode = mode;
      toggleDrawer(false);
      renderModeView();
    }

    function clearCurrentMode() {
      histories[currentMode] = [];
      saveHistories();
      toggleDrawer(false);
      renderModeView();
    }

    async function sendMessageText(text, speakReply = false) {
      const clean = String(text || "").trim();
      const activeImg = pendingImage;
      const activeFile = pendingFileSummary;

      if (!clean && !activeImg && !activeFile) return;

      const w = document.getElementById("welcome");
      if (w) w.remove();

      const combinedPrompt = [
        clean,
        activeFile,
        activeImg ? \`کاروونکي یو عکس (\${activeImg.name}) اپلوډ کړی دی. په عکس کې متن یا منځپانګه وګورئ او ځواب ورکړئ.\` : ""
      ].filter(Boolean).join("\\n\\n");

      const displayUserText = clean || (activeImg ? "عکس ولېږل شو" : "فایل د ژباړې لپاره ولېږل شو");
      const imgPreviewUrl = activeImg ? activeImg.dataUrl : "";

      histories[currentMode].push({ text: displayUserText, role: "user", imageUrl: imgPreviewUrl });
      saveHistories();
      chatEl.appendChild(createBubble(displayUserText, "user", imgPreviewUrl));
      scrollAllLinesToBottom();

      pendingImage = null;
      pendingFileSummary = "";
      renderAttachmentBar();

      if (navigator.onLine === false) {
        const offText = "تاسو اوس آفلاین (بې انټرنیټه) یاست؛ پخواني چټونه خوندي دي، او د نوي AI ځواب لپاره انټرنیټ فعال کړئ.";
        histories[currentMode].push({ text: offText, role: "bot" });
        saveHistories();
        chatEl.appendChild(createBubble(offText, "bot"));
        scrollAllLinesToBottom();
        return;
      }

      const loadingBubble = createBubble("ځواب چمتو کېږي...", "bot");
      chatEl.appendChild(loadingBubble);
      scrollAllLinesToBottom();

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: combinedPrompt,
            mode: currentMode,
            lang: langSelectEl.value || "پښتو",
            imageBase64: activeImg ? activeImg.dataUrl.split(",")[1] : "",
            imageMimeType: activeImg ? activeImg.mimeType : ""
          })
        });
        const data = await res.json();
        loadingBubble.remove();

        const replyText = data.reply || "ځواب ترلاسه نه شو.";
        const generatedImgUrl = data.imageUrl || "";
        histories[currentMode].push({ text: replyText, role: "bot", imageUrl: generatedImgUrl });
        saveHistories();
        chatEl.appendChild(createBubble(replyText, "bot", generatedImgUrl));
        scrollAllLinesToBottom();

        if (speakReply || callActive) {
          speakText(replyText);
        }
      } catch (err) {
        loadingBubble.remove();
        const errText = navigator.onLine === false
          ? "تاسو آفلاین یاست؛ پخواني چټونه شته او د نوي ځواب لپاره انټرنیټ وګورئ."
          : "❌ له سرور سره اړیکه پرې شوه.";
        histories[currentMode].push({ text: errText, role: "bot" });
        saveHistories();
        chatEl.appendChild(createBubble(errText, "bot"));
        scrollAllLinesToBottom();
      }
    }

    formEl.addEventListener("submit", async (e) => {
      e.preventDefault();
      const text = inputEl.value.trim();
      inputEl.value = "";
      await sendMessageText(text);
    });

    try {
      if (localStorage.getItem(THEME_KEY) === "dark") {
        document.body.classList.add("dark");
      }
    } catch (_) {}

    if ("caches" in window) {
      caches.open(OFFLINE_CACHE_NAME).then((cache) => {
        cache.put(window.location.href, new Response(document.documentElement.outerHTML, {
          headers: { "Content-Type": "text/html; charset=utf-8" }
        })).catch(() => {});
      }).catch(() => {});
    }

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    renderModeView();
    if (document.readyState === "complete") {
      revealAppAfterLoad();
    } else {
      window.addEventListener("load", revealAppAfterLoad, { once: true });
      setTimeout(revealAppAfterLoad, 1200);
    }
  ` + `</` + `script>
</body>
</html>`;

const SW_JS = `const CACHE_NAME = "turab-erfan-ai-sw-v3";
const CORE = ["/", "/manifest.webmanifest", "/icon-192.png", "/icon-512.png"];
self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(CORE.map((u) =>
        fetch(u, { cache: "reload" }).then((res) => { if (res && res.ok) return cache.put(u, res); }).catch(() => {})
      ))
    )
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.indexOf("/api/") === 0 || url.pathname === "/sw.js" || url.pathname === "/webhook") return;

  if (req.mode === "navigate") {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match("/");
      const update = fetch(req).then((res) => {
        if (res && res.ok) cache.put("/", res.clone());
        return res;
      });
      if (cached) {
        event.waitUntil(update.catch(() => {}));
        return cached;
      }
      try { return await update; }
      catch (e) { return new Response("Offline", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } }); }
    })());
    return;
  }
  event.respondWith(
    caches.match(req).then((cached) => {
      const net = fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      });
      if (cached) {
        event.waitUntil(net.catch(() => {}));
        return cached;
      }
      return net;
    })
  );
});`;

const MANIFEST_JSON = JSON.stringify({
  name: "Turab Erfan AI",
  short_name: "Turab Erfan",
  description: "Turab Erfan AI",
  id: "/",
  start_url: "/",
  scope: "/",
  display: "standalone",
  orientation: "portrait",
  lang: "ps",
  dir: "rtl",
  background_color: "#0f172a",
  theme_color: "#0f172a",
  icons: [
    { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
    { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
  ]
});

const ICON_192_B64 = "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";
const ICON_512_B64 = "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";

function pngResponse(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Response(bytes, {
    status: 200,
    headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=86400" }
  });
}

async function generateReplyWithFallback(prompt, systemInstruction, env, imageData = null) {
  const errors = [];

  if (env.GEMINI_API_KEY) {
    const geminiModels = ["gemini-3.5-flash-lite", "gemini-3.8-flash"];

    for (const model of geminiModels) {
      try {
        const parts = [{ text: prompt }];
        if (imageData && imageData.base64 && imageData.mimeType) {
          parts.push({
            inline_data: {
              mime_type: imageData.mimeType,
              data: imageData.base64
            }
          });
        }

        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.GEMINI_API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              system_instruction: { parts: [{ text: systemInstruction }] },
              contents: [{ parts }],
              generationConfig: { temperature: 0.7 }
            })
          }
        );

        if (geminiRes.ok) {
          const gData = await geminiRes.json();
          const gText = gData?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (gText) {
            return { reply: gText };
          }
        } else {
          errors.push(`Gemini/${model} (${geminiRes.status})`);
        }
      } catch (err) {
        errors.push(`Gemini/${model} (network)`);
      }
    }
  } else {
    errors.push("GEMINI_API_KEY missing");
  }

  if (env.GROQ_API_KEY) {
    try {
      const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${env.GROQ_API_KEY}`
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: systemInstruction },
            { role: "user", content: prompt }
          ],
          temperature: 0.7
        })
      });

      if (groqRes.ok) {
        const grData = await groqRes.json();
        const grText = grData?.choices?.[0]?.message?.content?.trim();
        if (grText) {
          return { reply: grText };
        }
      } else {
        errors.push(`Groq (${groqRes.status})`);
      }
    } catch (err) {
      errors.push("Groq (network)");
    }
  }

  if (env.OPENROUTER_API_KEY) {
    try {
      const orRes = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${env.OPENROUTER_API_KEY}`,
          "HTTP-Referer": "https://turab-ai.turabirfan10.workers.dev",
          "X-Title": "Turab Erfan AI"
        },
        body: JSON.stringify({
          model: "openrouter/free",
          messages: [
            { role: "system", content: systemInstruction },
            { role: "user", content: prompt }
          ],
          temperature: 0.7
        })
      });

      if (orRes.ok) {
        const orData = await orRes.json();
        const orText = orData?.choices?.[0]?.message?.content?.trim();
        if (orText) {
          return { reply: orText };
        }
      } else {
        errors.push(`OpenRouter (${orRes.status})`);
      }
    } catch (err) {
      errors.push("OpenRouter (network)");
    }
  }

  throw new Error(`هیڅ AI ځواب ورنکړ (${errors.join(" | ")})`);
}

async function generateImagePromptEnglish(userPrompt, env) {
  const sys = "Convert the user's image request into a concise, vivid English image generation prompt (max 35 words). Output ONLY the English prompt, no extra text.";
  try {
    const res = await generateReplyWithFallback(userPrompt, sys, env);
    const cleaned = (res.reply || "").replace(/^["']|["']$/g, "").trim();
    if (cleaned) return cleaned;
  } catch (_) {}
  return userPrompt;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/sw.js") {
      return new Response(SW_JS, {
        status: 200,
        headers: {
          "Content-Type": "application/javascript; charset=utf-8",
          "Service-Worker-Allowed": "/",
          "Cache-Control": "no-cache"
        }
      });
    }

    if (url.pathname === "/.well-known/assetlinks.json") {
      return new Response(JSON.stringify([
        {
          relation: ["delegate_permission/common.handle_all_urls"],
          target: {
            namespace: "android_app",
            package_name: "dev.workers.turabirfan10.turab_ai.twa",
            sha256_cert_fingerprints: ["56:6E:7A:58:94:D2:E8:7E:B6:AC:3F:DB:1D:9A:56:FF:A8:54:A3:29:A5:79:78:71:DF:05:8F:CE:EF:DC:21:6D"]
          }
        }
      ]), {
        status: 200,
        headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=300" }
      });
    }

    if (url.pathname === "/manifest.webmanifest" || url.pathname === "/manifest.json") {
      return new Response(MANIFEST_JSON, {
        status: 200,
        headers: { "Content-Type": "application/manifest+json; charset=utf-8", "Cache-Control": "public, max-age=3600" }
      });
    }
    if (url.pathname === "/icon-192.png") return pngResponse(ICON_192_B64);
    if (url.pathname === "/icon-512.png") return pngResponse(ICON_512_B64);

    if (url.pathname === "/webhook") {
      if (request.method === "GET") {
        const mode = url.searchParams.get("hub.mode");
        const token = url.searchParams.get("hub.verify_token");
        const challenge = url.searchParams.get("hub.challenge");
        if (mode === "subscribe" && token && env.WHATSAPP_VERIFY_TOKEN && token === env.WHATSAPP_VERIFY_TOKEN) {
          return new Response(challenge || "", { status: 200 });
        }
        return new Response("Forbidden", { status: 403 });
      }

      if (request.method === "POST") {
        try {
          const body = await request.json();
          const msg = body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
          const from = msg?.from;
          const textBody = msg?.text?.body;

          if (from && textBody && env.WHATSAPP_TOKEN && env.WHATSAPP_PHONE_NUMBER_ID) {
            const sys = "تاسو د توراب عرفان (Turab Erfan AI) هوښیار مرستیال یاست. لنډ او ګټور ځواب ورکړئ.";
            const ai = await generateReplyWithFallback(textBody, sys, env);
            await fetch(`https://graph.facebook.com/v21.0/${env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${env.WHATSAPP_TOKEN}`
              },
              body: JSON.stringify({
                messaging_product: "whatsapp",
                to: from,
                text: { body: ai.reply }
              })
            });
          }
          return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { "Content-Type": "application/json" } });
        } catch (err) {
          return new Response(JSON.stringify({ ok: false }), { status: 200, headers: { "Content-Type": "application/json" } });
        }
      }
    }

    if (request.method === "POST" && url.pathname === "/api/chat") {
      try {
        const { message, mode, lang, imageBase64, imageMimeType } = await request.json();

        if (!message || !String(message).trim()) {
          return new Response(
            JSON.stringify({ reply: "مهرباني وکړئ یو پیغام یا فایل ولیکئ." }),
            { status: 200, headers: { "Content-Type": "application/json; charset=utf-8" } }
          );
        }

        if (mode === "image" && !(imageBase64 && imageMimeType)) {
          const hasAnyKey = env.GEMINI_API_KEY || env.GROQ_API_KEY || env.OPENROUTER_API_KEY;
          const engPrompt = hasAnyKey
            ? await generateImagePromptEnglish(String(message), env)
            : String(message);
          const seed = Math.floor(Math.random() * 900000) + 100000;
          const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(engPrompt)}?width=768&height=768&nologo=true&seed=${seed}`;
          return new Response(
            JSON.stringify({
              reply: "انځور چمتو شو:",
              imageUrl
            }),
            { status: 200, headers: { "Content-Type": "application/json; charset=utf-8" } }
          );
        }

        const hasAnyKey = env.GEMINI_API_KEY || env.GROQ_API_KEY || env.OPENROUTER_API_KEY;
        if (!hasAnyKey) {
          return new Response(
            JSON.stringify({ reply: "هیڅ API کیلي په Cloudflare Secrets کې نه ده تنظیم شوې." }),
            { status: 200, headers: { "Content-Type": "application/json; charset=utf-8" } }
          );
        }

        const targetLang = lang || "پښتو";
        let modeInstruction = "";
        if (mode === "translate") {
          modeInstruction = ` یوازې د ورکړل شوي متن یا فایل ژباړه په دقیقه توګه ${targetLang} ژبې ته ولیکئ. هیڅ اضافه مقدمه یا تشریح مه زیاتوئ.`;
        } else if (mode === "write") {
          modeInstruction = " د لیکلو، مقالې، لیک یا شعر په ښکلې او منظمې بڼې ځواب ورکړئ.";
        } else if (mode === "image") {
          modeInstruction = " د اپلوډ شوي انځور بشپړ او روښانه تشریح ولیکئ.";
        } else if (mode === "qa") {
          modeInstruction = " پوښتنې ته دقیق، روښانه او لنډ یا مفصل معلومات ورکړئ.";
        }

        const systemPrompt = mode === "translate"
          ? `تاسو یو مسلکي ژباړن یاست. متن په دقیقه او طبیعي توګه ${targetLang} ژبې ته وژباړئ.${modeInstruction}`
          : `تاسو د توراب عرفان (Turab Erfan AI) هوښیار مرستیال یاست. ځوابونه واضح، ګټور او په ${targetLang} ژبه ورکړئ.${modeInstruction}`;

        const imageData = imageBase64 && imageMimeType ? { base64: imageBase64, mimeType: imageMimeType } : null;
        const aiResult = await generateReplyWithFallback(String(message), systemPrompt, env, imageData);

        return new Response(
          JSON.stringify({ reply: aiResult.reply }),
          { status: 200, headers: { "Content-Type": "application/json; charset=utf-8" } }
        );
      } catch (err) {
        return new Response(
          JSON.stringify({ reply: `بښنه غواړم، ځواب ترلاسه نه شو. (${err.message})` }),
          { status: 200, headers: { "Content-Type": "application/json; charset=utf-8" } }
        );
      }
    }

    return new Response(CHAT_HTML, {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=0, must-revalidate"
      }
    });
  }
}; 
