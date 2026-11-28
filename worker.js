const CHAT_HTML = `<!DOCTYPE html>
<html lang="ps" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Turab Erfan</title>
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

const SW_JS = `const CACHE_NAME = "turab-erfan-ai-sw-v2";
self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      fetch("/", { cache: "reload" }).then((res) => { if (res && res.ok) return cache.put("/", res); })
    ).catch(() => {})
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
    caches.match(req).then((cached) => cached || fetch(req).catch(() => cached))
  );
});`;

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
