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
    body {
      margin: 0;
      background: var(--bg);
      color: var(--text);
      display: flex;
      flex-direction: column;
      height: 100vh;
      transition: background 0.2s ease, color 0.2s ease;
    }
    header {
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      padding: 12px 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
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
      overflow-y: auto;
      padding: 18px 16px;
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
      max-width: 85%;
      padding: 11px 15px;
      border-radius: 16px;
      line-height: 1.65;
      white-space: pre-wrap;
      word-break: break-word;
      font-size: 14px;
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
    .meta {
      font-size: 11px;
      color: var(--muted);
      margin-top: 6px;
    }
    .preview-img {
      max-width: 220px;
      border-radius: 10px;
      display: block;
      margin-bottom: 6px;
    }
    .attachment-bar {
      padding: 0 16px 6px;
      display: none;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      font-size: 12px;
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
      padding: 8px 14px 14px;
    }
    .tool-row {
      display: flex;
      gap: 8px;
      margin-bottom: 8px;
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
      width: 40px;
      height: 40px;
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
      height: 100vh;
      background: var(--surface);
      border-left: 1px solid var(--border);
      z-index: 50;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 18px 14px;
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
      margin-top: 10px;
      width: 100%;
      border: 1px solid #bbf7d0;
      background: #dcfce7;
      color: #166534;
      padding: 12px 14px;
      border-radius: 14px;
      font-size: 14px;
      font-weight: bold;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      gap: 10px;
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
      border-top: 1px solid var(--border);
    }
    .foot-btn {
      background: var(--surface-soft);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 10px 8px;
      font-size: 13px;
      font-weight: bold;
      cursor: pointer;
    }
  </style>
</head>
<body>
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
      <button id="openMenuBtn" class="menu-btn" type="button" aria-label="مینو">☰</button>
    </div>
  </header>

  <div id="chat"></div>

  <div id="attachmentBar" class="attachment-bar"></div>

  <div class="input-wrap">
    <div class="tool-row">
      <button id="imgUploadBtn" class="tool-btn" type="button">🖼️ عکس اپلوډ</button>
      <button id="audioUploadBtn" class="tool-btn" type="button">🎵 وایس/فایل ژباړه</button>
      <button id="callBtn" class="tool-btn" type="button">📞 زنګ / خبرې</button>
    </div>

    <input id="imageFileInput" type="file" accept="image/*" style="display:none;" />
    <input id="audioFileInput" type="file" accept="audio/*,.txt,.md,.json,.csv" style="display:none;" />

    <form id="chatForm">
      <input id="msgInput" type="text" placeholder="خپله پوښتنه ولیکئ..." autocomplete="off" />
      <button class="send" type="submit" aria-label="لېږل">➤</button>
    </form>
  </div>

  <div id="drawerBackdrop" class="drawer-backdrop"></div>
  <aside id="drawer" class="drawer">
    <div>
      <div class="drawer-brand">
        <span>Turab Erfan</span>
        <span class="drawer-spark">✦</span>
      </div>
      <div class="nav-list">
        <button id="nav-chat" class="nav-item active" type="button" data-mode="chat">💬 <span>چټ</span></button>
        <button id="nav-translate" class="nav-item" type="button" data-mode="translate">🌐 <span>ژباړه</span></button>
        <button id="nav-write" class="nav-item" type="button" data-mode="write">✍️ <span>لیکل</span></button>
        <button id="nav-image" class="nav-item" type="button" data-mode="image">🎨 <span>انځور</span></button>
        <button id="nav-qa" class="nav-item" type="button" data-mode="qa">🧠 <span>پوښتنې او ځوابونه</span></button>
      </div>

      <a class="support-btn" href="https://wa.me/93777179674" target="_blank" rel="noopener noreferrer">
        📞 <span>له سپورټ ټیم سره رابطه</span>
      </a>
    </div>

    <div class="drawer-footer">
      <button id="clearBtn" class="foot-btn" type="button">🗑️ پاکول</button>
      <button id="themeBtn" class="foot-btn" type="button">◐ رنګ</button>
    </div>
  </aside>

  <script>
    (function () {
      var MODES = {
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

      var currentMode = "chat";
      var pendingImage = null;
      var pendingFileSummary = "";
      var callActive = false;
      var recognition = null;

      var histories = {
        chat: [],
        translate: [],
        write: [],
        image: [],
        qa: []
      };

      var chatEl = document.getElementById("chat");
      var formEl = document.getElementById("chatForm");
      var inputEl = document.getElementById("msgInput");
      var pageTitleEl = document.getElementById("pageTitle");
      var pageSubEl = document.getElementById("pageSub");
      var langSelectEl = document.getElementById("translateLang");
      var drawerEl = document.getElementById("drawer");
      var backdropEl = document.getElementById("drawerBackdrop");
      var attachBarEl = document.getElementById("attachmentBar");
      var callBtnEl = document.getElementById("callBtn");
      var imageInputEl = document.getElementById("imageFileInput");
      var audioInputEl = document.getElementById("audioFileInput");

      function toggleDrawer(open) {
        if (open) {
          drawerEl.classList.add("open");
          backdropEl.classList.add("open");
        } else {
          drawerEl.classList.remove("open");
          backdropEl.classList.remove("open");
        }
      }

      function toggleTheme() {
        document.body.classList.toggle("dark");
      }

      function renderAttachmentBar() {
        attachBarEl.innerHTML = "";
        var hasItem = false;

        if (pendingImage) {
          hasItem = true;
          var chip1 = document.createElement("div");
          chip1.className = "attach-chip";
          var span1 = document.createElement("span");
          span1.textContent = "🖼️ " + pendingImage.name;
          var rm1 = document.createElement("button");
          rm1.type = "button";
          rm1.textContent = "×";
          rm1.onclick = function () {
            pendingImage = null;
            renderAttachmentBar();
          };
          chip1.appendChild(span1);
          chip1.appendChild(rm1);
          attachBarEl.appendChild(chip1);
        }

        if (pendingFileSummary) {
          hasItem = true;
          var chip2 = document.createElement("div");
          chip2.className = "attach-chip";
          var span2 = document.createElement("span");
          span2.textContent = "🎵 فایل: " + pendingFileSummary.slice(0, 28) + "...";
          var rm2 = document.createElement("button");
          rm2.type = "button";
          rm2.textContent = "×";
          rm2.onclick = function () {
            pendingFileSummary = "";
            renderAttachmentBar();
          };
          chip2.appendChild(span2);
          chip2.appendChild(rm2);
          attachBarEl.appendChild(chip2);
        }

        if (hasItem) {
          attachBarEl.classList.add("active");
        } else {
          attachBarEl.classList.remove("active");
        }
      }

      imageInputEl.addEventListener("change", function (e) {
        var file = e.target.files && e.target.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
          pendingImage = {
            name: file.name,
            dataUrl: reader.result,
            mimeType: file.type || "image/jpeg"
          };
          renderAttachmentBar();
        };
        reader.readAsDataURL(file);
        e.target.value = "";
      });

      audioInputEl.addEventListener("change", function (e) {
        var file = e.target.files && e.target.files[0];
        if (!file) return;
        var targetLang = langSelectEl.value || "پښتو";

        if (file.type && file.type.indexOf("audio/") === 0) {
          pendingFileSummary = "غږیز فایل (" + file.name + ") اپلوډ شو. مهرباني وکړئ د " + targetLang + " ژبې د ژباړې او مرستې لپاره لارښوونه ورکړئ.";
          renderAttachmentBar();
        } else {
          file.text().then(function (txt) {
            pendingFileSummary = "د فایل (" + file.name + ") متن د " + targetLang + " ژبې لپاره:\n" + txt.slice(0, 2000);
            renderAttachmentBar();
          });
        }
        e.target.value = "";
      });

      function speakText(text) {
        if (!("speechSynthesis" in window)) return;
        try {
          window.speechSynthesis.cancel();
          var utter = new SpeechSynthesisUtterance(text);
          utter.lang = "ps-AF";
          window.speechSynthesis.speak(utter);
        } catch (err) {}
      }

      function toggleVoiceCall() {
        var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRec) {
          addMessage("په دې براوزر کې ژوندی غږیز زنګ نشته؛ متن یا غږیز فایل وکاروئ.", "bot", "");
          return;
        }

        if (!callActive) {
          callActive = true;
          callBtnEl.classList.add("active-call");
          callBtnEl.textContent = "📴 زنګ بندول";
          recognition = new SpeechRec();
          recognition.lang = "ps-AF";
          recognition.interimResults = false;
          recognition.onresult = function (event) {
            var spoken = (event.results && event.results[0] && event.results[0][0] && event.results[0][0].transcript) || "";
            if (spoken.trim()) {
              sendMessageText(spoken.trim(), true);
            }
          };
          recognition.onend = function () {
            if (callActive && recognition) {
              try { recognition.start(); } catch (e) {}
            }
          };
          try { recognition.start(); } catch (e) {}
        } else {
          callActive = false;
          callBtnEl.classList.remove("active-call");
          callBtnEl.textContent = "📞 زنګ / خبرې";
          if (recognition) {
            try { recognition.stop(); } catch (e) {}
          }
          if ("speechSynthesis" in window) {
            try { window.speechSynthesis.cancel(); } catch (e) {}
          }
        }
      }

      function renderWelcome(cfg) {
        var wrap = document.createElement("div");
        wrap.id = "welcome";

        var orb = document.createElement("div");
        orb.className = "orb";

        var brand = document.createElement("div");
        brand.className = "brand-name";
        brand.textContent = "Turab Erfan";

        var sub = document.createElement("div");
        sub.className = "welcome-sub";
        sub.textContent = cfg.welcomeSub;

        var list = document.createElement("div");
        list.className = "suggestions";

        for (var i = 0; i < cfg.suggestions.length; i++) {
          (function (s) {
            var btn = document.createElement("button");
            btn.type = "button";
            btn.className = "suggestion-btn";
            btn.textContent = s;
            btn.onclick = function () {
              sendMessageText(s, false);
            };
            list.appendChild(btn);
          })(cfg.suggestions[i]);
        }

        wrap.appendChild(orb);
        wrap.appendChild(brand);
        wrap.appendChild(sub);
        wrap.appendChild(list);
        chatEl.appendChild(wrap);
      }

      function createBubble(text, role, provider, imgUrl) {
        var box = document.createElement("div");
        box.className = "msg " + role;
        if (imgUrl) {
          var img = document.createElement("img");
          img.src = imgUrl;
          img.className = "preview-img";
          box.appendChild(img);
        }
        var txt = document.createElement("div");
        txt.textContent = text;
        box.appendChild(txt);

        if (provider && role === "bot") {
          var m = document.createElement("div");
          m.className = "meta";
          m.textContent = "سرچینه: " + provider;
          box.appendChild(m);
        }
        return box;
      }

      function addMessage(text, role, provider, imgUrl) {
        var w = document.getElementById("welcome");
        if (w) w.remove();
        histories[currentMode].push({ text: text, role: role, provider: provider || "", imgUrl: imgUrl || "" });
        chatEl.appendChild(createBubble(text, role, provider || "", imgUrl || ""));
        chatEl.scrollTop = chatEl.scrollHeight;
      }

      function renderModeView() {
        var cfg = MODES[currentMode];
        pageTitleEl.textContent = cfg.title;
        pageSubEl.textContent = cfg.sub;
        inputEl.placeholder = cfg.placeholder;
        langSelectEl.style.display = cfg.showLang ? "inline-block" : "none";

        var modeKeys = Object.keys(MODES);
        for (var i = 0; i < modeKeys.length; i++) {
          var m = modeKeys[i];
          var navBtn = document.getElementById("nav-" + m);
          if (navBtn) {
            if (m === currentMode) navBtn.classList.add("active");
            else navBtn.classList.remove("active");
          }
        }

        chatEl.innerHTML = "";
        var items = histories[currentMode];
        if (!items.length) {
          renderWelcome(cfg);
        } else {
          for (var j = 0; j < items.length; j++) {
            var item = items[j];
            chatEl.appendChild(createBubble(item.text, item.role, item.provider || "", item.imgUrl || ""));
          }
          chatEl.scrollTop = chatEl.scrollHeight;
        }
      }

      function switchMode(mode) {
        if (!MODES[mode]) return;
        currentMode = mode;
        toggleDrawer(false);
        renderModeView();
      }

      function sendMessageText(text, speakReply) {
        var clean = String(text || "").trim();
        var activeImg = pendingImage;
        var activeFile = pendingFileSummary;

        if (!clean && !activeImg && !activeFile) return Promise.resolve();

        var w = document.getElementById("welcome");
        if (w) w.remove();

        var parts = [];
        if (clean) parts.push(clean);
        if (activeFile) parts.push(activeFile);
        if (activeImg) parts.push("کاروونکي یو عکس (" + activeImg.name + ") اپلوډ کړی دی. په عکس کې متن یا منځپانګه وګورئ او ځواب ورکړئ.");
        var combinedPrompt = parts.join("\n\n");

        var displayUserText = clean || (activeImg ? "عکس ولېږل شو" : "فایل د ژباړې لپاره ولېږل شو");
        var imgPreviewUrl = activeImg ? activeImg.dataUrl : "";

        histories[currentMode].push({ text: displayUserText, role: "user", provider: "", imgUrl: imgPreviewUrl });
        chatEl.appendChild(createBubble(displayUserText, "user", "", imgPreviewUrl));

        pendingImage = null;
        pendingFileSummary = "";
        renderAttachmentBar();

        var loadingBubble = createBubble("ځواب چمتو کېږي...", "bot", "", "");
        chatEl.appendChild(loadingBubble);
        chatEl.scrollTop = chatEl.scrollHeight;

        var imgB64 = activeImg && activeImg.dataUrl ? activeImg.dataUrl.split(",")[1] || "" : "";
        var imgMime = activeImg ? activeImg.mimeType : "";

        return fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: combinedPrompt,
            mode: currentMode,
            lang: langSelectEl.value || "پښتو",
            imageBase64: imgB64,
            imageMimeType: imgMime
          })
        })
          .then(function (res) { return res.json(); })
          .then(function (data) {
            loadingBubble.remove();
            var replyText = (data && data.reply) ? data.reply : "ځواب ترلاسه نه شو.";
            var prov = (data && data.provider) ? data.provider : "";
            histories[currentMode].push({ text: replyText, role: "bot", provider: prov, imgUrl: "" });
            chatEl.appendChild(createBubble(replyText, "bot", prov, ""));
            if (speakReply || callActive) speakText(replyText);
            chatEl.scrollTop = chatEl.scrollHeight;
          })
          .catch(function () {
            loadingBubble.remove();
            var errText = "❌ له سرور سره اړیکه پرې شوه.";
            histories[currentMode].push({ text: errText, role: "bot", provider: "", imgUrl: "" });
            chatEl.appendChild(createBubble(errText, "bot", "", ""));
            chatEl.scrollTop = chatEl.scrollHeight;
          });
      }

      document.getElementById("openMenuBtn").addEventListener("click", function () { toggleDrawer(true); });
      backdropEl.addEventListener("click", function () { toggleDrawer(false); });
      document.getElementById("imgUploadBtn").addEventListener("click", function () { imageInputEl.click(); });
      document.getElementById("audioUploadBtn").addEventListener("click", function () { audioInputEl.click(); });
      callBtnEl.addEventListener("click", toggleVoiceCall);
      document.getElementById("clearBtn").addEventListener("click", function () {
        histories[currentMode] = [];
        toggleDrawer(false);
        renderModeView();
      });
      document.getElementById("themeBtn").addEventListener("click", toggleTheme);

      var navButtons = document.querySelectorAll(".nav-item[data-mode]");
      for (var k = 0; k < navButtons.length; k++) {
        navButtons[k].addEventListener("click", function () {
          switchMode(this.getAttribute("data-mode"));
        });
      }

      formEl.addEventListener("submit", function (e) {
        e.preventDefault();
        var text = inputEl.value.trim();
        if (!text && !pendingImage && !pendingFileSummary) return;
        inputEl.value = "";
        sendMessageText(text, false);
      });

      renderModeView();
    })();
  </script>
</body>
</html>`;

async function generateReplyWithFallback(prompt, systemInstruction, env, imageData) {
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
          "https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent?key=" + env.GEMINI_API_KEY,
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
          const gText = gData && gData.candidates && gData.candidates[0] && gData.candidates[0].content && gData.candidates[0].content.parts && gData.candidates[0].content.parts[0] && gData.candidates[0].content.parts[0].text
            ? gData.candidates[0].content.parts[0].text.trim()
            : "";
          if (gText) {
            return { reply: gText, provider: "gemini:" + model };
          }
        } else {
          errors.push("Gemini/" + model + " (" + geminiRes.status + ")");
        }
      } catch (err) {
        errors.push("Gemini/" + model + " (network)");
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
          "Authorization": "Bearer " + env.GROQ_API_KEY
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
        const grText = grData && grData.choices && grData.choices[0] && grData.choices[0].message && grData.choices[0].message.content
          ? grData.choices[0].message.content.trim()
          : "";
        if (grText) {
          return { reply: grText, provider: "groq" };
        }
      } else {
        errors.push("Groq (" + groqRes.status + ")");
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
          "Authorization": "Bearer " + env.OPENROUTER_API_KEY,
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
        const orText = orData && orData.choices && orData.choices[0] && orData.choices[0].message && orData.choices[0].message.content
          ? orData.choices[0].message.content.trim()
          : "";
        if (orText) {
          return { reply: orText, provider: "openrouter" };
        }
      } else {
        errors.push("OpenRouter (" + orRes.status + ")");
      }
    } catch (err) {
      errors.push("OpenRouter (network)");
    }
  }

  throw new Error("هیڅ AI ځواب ورنکړ (" + errors.join(" | ") + ")");
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "POST" && url.pathname === "/api/chat") {
      try {
        const body = await request.json();
        const message = body ? body.message : "";
        const mode = body ? body.mode : "";
        const lang = body ? body.lang : "";
        const imageBase64 = body ? body.imageBase64 : "";
        const imageMimeType = body ? body.imageMimeType : "";

        if (!message || !String(message).trim()) {
          return new Response(
            JSON.stringify({ reply: "مهرباني وکړئ یو پیغام یا فایل ولیکئ." }),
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
          modeInstruction = " پیغام یا د فایل منځپانګه په دقیقه توګه " + targetLang + " ژبې ته وژباړئ.";
        } else if (mode === "write") {
          modeInstruction = " د لیکلو، مقالې، لیک یا شعر په ښکلې او منظمې بڼې ځواب ورکړئ.";
        } else if (mode === "image") {
          modeInstruction = " د غوښتل شوي یا اپلوډ شوي انځور بشپړ او روښانه تشریح ولیکئ.";
        } else if (mode === "qa") {
          modeInstruction = " پوښتنې ته دقیق، روښانه او لنډ یا مفصل معلومات ورکړئ.";
        }

        const systemPrompt = "تاسو د توراب عرفان (Turab Erfan AI) هوښیار مرستیال یاست. ځوابونه واضح، ګټور او په " + targetLang + " ژبه ورکړئ." + modeInstruction;

        const imageData = imageBase64 && imageMimeType ? { base64: imageBase64, mimeType: imageMimeType } : null;
        const aiResult = await generateReplyWithFallback(String(message), systemPrompt, env, imageData);

        return new Response(
          JSON.stringify({ reply: aiResult.reply, provider: aiResult.provider }),
          { status: 200, headers: { "Content-Type": "application/json; charset=utf-8" } }
        );
      } catch (err) {
        return new Response(
          JSON.stringify({ reply: "بښنه غواړم، ځواب ترلاسه نه شو. (" + err.message + ")" }),
          { status: 200, headers: { "Content-Type": "application/json; charset=utf-8" } }
        );
      }
    }

    return new Response(CHAT_HTML, {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8" }
    });
  }
}; 
