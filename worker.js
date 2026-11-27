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
    .input-wrap {
      background: var(--bg);
      padding: 10px 14px 14px;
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
    input {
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

    /* Drawer Menu */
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
      right: -300px;
      width: 285px;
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
      padding: 12px 14px;
      border-radius: 14px;
      font-size: 15px;
      font-weight: bold;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      gap: 12px;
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
      <button class="menu-btn" type="button" onclick="toggleDrawer(true)" aria-label="مینو">☰</button>
    </div>
  </header>

  <div id="chat"></div>

  <div class="input-wrap">
    <form id="chatForm">
      <input id="msgInput" type="text" placeholder="خپله پوښتنه ولیکئ..." autocomplete="off" required />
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
    </div>
    <div class="drawer-footer">
      <button class="foot-btn" type="button" onclick="clearCurrentMode()">🗑️ پاکول</button>
      <button class="foot-btn" type="button" onclick="toggleTheme()">◐ رنګ</button>
    </div>
  </aside>

  <script>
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
    const histories = {
      chat: [],
      translate: [],
      write: [],
      image: [],
      qa: []
    };

    const chatEl = document.getElementById("chat");
    const formEl = document.getElementById("chatForm");
    const inputEl = document.getElementById("msgInput");
    const pageTitleEl = document.getElementById("pageTitle");
    const pageSubEl = document.getElementById("pageSub");
    const langSelectEl = document.getElementById("translateLang");
    const drawerEl = document.getElementById("drawer");
    const backdropEl = document.getElementById("drawerBackdrop");

    function toggleDrawer(open) {
      drawerEl.classList.toggle("open", open);
      backdropEl.classList.toggle("open", open);
    }

    function toggleTheme() {
      document.body.classList.toggle("dark");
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

    function createBubble(text, role, provider = "") {
      const box = document.createElement("div");
      box.className = "msg " + role;
      box.textContent = text;
      if (provider && role === "bot") {
        const m = document.createElement("div");
        m.className = "meta";
        m.textContent = "سرچینه: " + provider;
        box.appendChild(m);
      }
      return box;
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
          chatEl.appendChild(createBubble(item.text, item.role, item.provider || ""));
        });
        chatEl.scrollTop = chatEl.scrollHeight;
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
      toggleDrawer(false);
      renderModeView();
    }

    async function sendMessageText(text) {
      const clean = String(text || "").trim();
      if (!clean) return;

      const w = document.getElementById("welcome");
      if (w) w.remove();

      histories[currentMode].push({ text: clean, role: "user" });
      chatEl.appendChild(createBubble(clean, "user"));

      const loadingBubble = createBubble("ځواب چمتو کېږي...", "bot");
      chatEl.appendChild(loadingBubble);
      chatEl.scrollTop = chatEl.scrollHeight;

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: clean,
            mode: currentMode,
            lang: langSelectEl.value || "پښتو"
          })
        });
        const data = await res.json();
        loadingBubble.remove();

        const replyText = data.reply || "ځواب ترلاسه نه شو.";
        const prov = data.provider || "";
        histories[currentMode].push({ text: replyText, role: "bot", provider: prov });
        chatEl.appendChild(createBubble(replyText, "bot", prov));
      } catch (err) {
        loadingBubble.remove();
        const errText = "❌ له سرور سره اړیکه پرې شوه.";
        histories[currentMode].push({ text: errText, role: "bot" });
        chatEl.appendChild(createBubble(errText, "bot"));
      }
      chatEl.scrollTop = chatEl.scrollHeight;
    }

    formEl.addEventListener("submit", async (e) => {
      e.preventDefault();
      const text = inputEl.value.trim();
      if (!text) return;
      inputEl.value = "";
      await sendMessageText(text);
    });

    renderModeView();
  </script>
</body>
</html>`;

async function generateReplyWithFallback(prompt, systemInstruction, env) {
  const errors = [];

  if (env.GEMINI_API_KEY) {
    const geminiModels = ["gemini-3.5-flash-lite", "gemini-3.8-flash"];

    for (const model of geminiModels) {
      try {
        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.GEMINI_API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              system_instruction: { parts: [{ text: systemInstruction }] },
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { temperature: 0.7 }
            })
          }
        );

        if (geminiRes.ok) {
          const gData = await geminiRes.json();
          const gText = gData?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (gText) {
            return { reply: gText, provider: `gemini:${model}` };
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
          return { reply: grText, provider: "groq" };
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
          return { reply: orText, provider: "openrouter" };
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

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "POST" && url.pathname === "/api/chat") {
      try {
        const { message, mode, lang } = await request.json();

        if (!message || !String(message).trim()) {
          return new Response(
            JSON.stringify({ reply: "مهرباني وکړئ یو پیغام ولیکئ." }),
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

        let modeInstruction = "";
        if (mode === "translate") {
          modeInstruction = ` پیغام په دقیقه توګه ${lang || "پښتو"} ژبې ته وژباړئ.`;
        } else if (mode === "write") {
          modeInstruction = " د لیکلو، مقالې، لیک یا شعر په ښکلې او منظمې بڼې ځواب ورکړئ.";
        } else if (mode === "image") {
          modeInstruction = " د غوښتل شوي انځور بشپړ او روښانه تشریح ولیکئ.";
        } else if (mode === "qa") {
          modeInstruction = " پوښتنې ته دقیق، روښانه او لنډ یا مفصل معلومات ورکړئ.";
        }

        const systemPrompt = `تاسو د توراب عرفان (Turab Erfan AI) هوښیار مرستیال یاست. ځوابونه واضح، ګټور او په ${lang || "پښتو"} ژبه ورکړئ.${modeInstruction}`;

        const aiResult = await generateReplyWithFallback(String(message), systemPrompt, env);

        return new Response(
          JSON.stringify({ reply: aiResult.reply, provider: aiResult.provider }),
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
      headers: { "Content-Type": "text/html; charset=utf-8" }
    });
  }
};
