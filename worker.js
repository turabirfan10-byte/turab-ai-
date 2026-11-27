export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "POST" && url.pathname === "/api/chat") {
      try {
        const { message, mode, lang } = await request.json();
        const apiKey = env.GEMINI_API_KEY;

        if (!apiKey) {
          return new Response(JSON.stringify({ error: "API Key نه ده تنظیم شوې." }), {
            status: 500,
            headers: { "Content-Type": "application/json" }
          });
        }

        let systemPrompt = "ته د محترم ښاغلي انجینر توراب عرفان (Turab Erfan) ځیرک AI مرستیال یې. تل په روانه، سمه او محترمانه پښتو ژبه ځواب ورکوه.";
        if (mode === "translate") {
          systemPrompt = `ته یو مسلکي ژباړونکی یې. ورکړل شوی متن په دقیق او طبیعي ډول ${lang || "پښتو"} ژبې ته وژباړه. یوازې ژباړه ولیکه.`;
        } else if (mode === "write") {
          systemPrompt = "ته یو مسلکي پښتو لیکوال یې. مقالې، رسمي ایمیلونه، او معلوماتي لیکنې په خورا منظم او معیاري ډول ولیکه.";
        } else if (mode === "qa") {
          systemPrompt = "ته د معلوماتو یو چټک او دقیق مرستیال یې. پوښتنو ته لنډ، دقیق او مستند پښتو ځوابونه ورکوه.";
        } else if (mode === "image") {
          systemPrompt = "Translate the user's image description into a short, vivid, high-quality English image generation prompt. Return ONLY the English prompt, nothing else.";
        }

        const response = await fetch(
          "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "X-goog-api-key": apiKey
            },
            body: JSON.stringify({
              contents: [
                {
                  parts: [{ text: `${systemPrompt}\n\nکارونکی: ${message}` }]
                }
              ]
            })
          }
        );

        const data = await response.json();
        const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "بښنه غواړم، ځواب ترلاسه نه شو.";

        if (mode === "image") {
          const imgPrompt = encodeURIComponent(reply.trim());
          const imageUrl = `https://image.pollinations.ai/prompt/${imgPrompt}?width=1024&height=1024&nologo=true`;
          return new Response(JSON.stringify({ reply: "", imageUrl }), {
            headers: { "Content-Type": "application/json" }
          });
        }

        return new Response(JSON.stringify({ reply }), {
          headers: { "Content-Type": "application/json" }
        });
      } catch (err) {
        return new Response(JSON.stringify({ error: "تخنیکي ستونزه رامنځته شوه: " + err.message }), {
          status: 500,
          headers: { "Content-Type": "application/json" }
        });
      }
    }

    return new Response(HTML, {
      headers: { "Content-Type": "text/html; charset=utf-8" }
    });
  }
};

const HTML = `<!DOCTYPE html>
<html lang="ps" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Turab Erfan AI</title>
  <style>
    :root {
      --bg: #f4f6fb;
      --surface: #ffffff;
      --text: #1e293b;
      --muted: #64748b;
      --border: #e2e8f0;
      --accent: linear-gradient(135deg, #6366f1, #0ea5e9);
      --user-bg: linear-gradient(135deg, #6366f1, #8b5cf6);
      --pill-bg: #ffffff;
    }
    body.dark {
      --bg: #0f172a;
      --surface: #1e293b;
      --text: #f8fafc;
      --muted: #94a3b8;
      --border: #334155;
      --pill-bg: #1e293b;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, -apple-system, sans-serif; }
    body { background: var(--bg); color: var(--text); height: 100dvh; display: flex; flex-direction: column; overflow: hidden; }

    /* Header */
    header {
      background: var(--surface);
      padding: 12px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid var(--border);
      z-index: 10;
    }
    .header-right { display: flex; align-items: center; gap: 12px; }
    .menu-btn {
      width: 40px; height: 40px; border-radius: 10px; border: 1px solid var(--border);
      background: var(--surface); color: var(--text); font-size: 20px; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
    }
    .header-title h1 { font-size: 18px; font-weight: 700; display: flex; align-items: center; gap: 6px; }
    .header-title p { font-size: 12px; color: var(--muted); margin-top: 2px; }
    #langSelect {
      display: none; padding: 6px 12px; border-radius: 10px; border: 1px solid var(--border);
      background: var(--surface); color: var(--text); font-size: 14px; outline: none;
    }

    /* Sidebar */
    .overlay {
      position: fixed; inset: 0; background: rgba(0,0,0,0.4);
      display: none; z-index: 20;
    }
    .overlay.show { display: block; }
    aside {
      position: fixed; top: 0; right: -290px; width: 280px; height: 100%;
      background: var(--surface); z-index: 30; transition: right 0.25s ease;
      display: flex; flex-direction: column; justify-content: space-between;
      padding: 20px 14px; box-shadow: -4px 0 20px rgba(0,0,0,0.1);
    }
    aside.open { right: 0; }
    .brand { display: flex; align-items: center; justify-content: flex-end; gap: 10px; margin-bottom: 24px; padding: 0 8px; }
    .brand-name { font-size: 20px; font-weight: 800; }
    .brand-icon {
      width: 38px; height: 38px; border-radius: 12px; background: var(--accent);
      color: #fff; display: flex; align-items: center; justify-content: center; font-size: 18px;
    }
    .nav-list { display: flex; flex-direction: column; gap: 6px; }
    .nav-item {
      display: flex; align-items: center; gap: 12px; padding: 12px 14px;
      border-radius: 14px; border: none; background: transparent; color: var(--text);
      font-size: 15px; font-weight: 500; cursor: pointer; text-align: right; text-decoration: none;
    }
    .nav-item.active { background: rgba(99, 102, 241, 0.12); color: #4f46e5; font-weight: 700; }
    .nav-item.support {
      margin-top: 8px; background: rgba(34, 197, 94, 0.12); color: #16a34a; font-weight: 600;
    }
    .sidebar-footer { display: flex; gap: 10px; padding-top: 12px; border-top: 1px solid var(--border); }
    .footer-btn {
      flex: 1; padding: 10px; border-radius: 12px; border: 1px solid var(--border);
      background: var(--surface); color: var(--text); font-size: 14px; cursor: pointer;
      display: flex; align-items: center; justify-content: center; gap: 6px;
    }

    /* Main Chat Area */
    main {
      flex: 1; overflow-y: auto; padding: 20px 16px;
      display: flex; flex-direction: column; gap: 14px;
    }
    .welcome {
      margin: auto; text-align: center; max-width: 420px; width: 100%;
      display: flex; flex-direction: column; align-items: center; gap: 14px;
    }
    .orb {
      width: 84px; height: 84px; border-radius: 50%;
      background: radial-gradient(circle at 30% 30%, #818cf8, #4f46e5 60%, #0ea5e9);
      box-shadow: 0 10px 30px rgba(79, 70, 229, 0.35);
    }
    .welcome h2 { font-size: 24px; color: #2563eb; font-weight: 800; }
    .welcome p { font-size: 14px; color: var(--muted); line-height: 1.6; }
    .examples { display: flex; flex-direction: column; gap: 10px; width: 100%; margin-top: 6px; }
    .ex-btn {
      background: var(--pill-bg); color: var(--text); border: 1px solid var(--border);
      padding: 12px 16px; border-radius: 24px; font-size: 14px; cursor: pointer;
      box-shadow: 0 2px 6px rgba(0,0,0,0.03); transition: transform 0.15s;
    }
    .ex-btn:active { transform: scale(0.98); }

    /* Messages */
    .msg {
      max-width: 85%; padding: 12px 16px; border-radius: 18px;
      font-size: 15px; line-height: 1.7; white-space: pre-wrap; word-wrap: break-word;
    }
    .msg.user { align-self: flex-start; background: var(--user-bg); color: #fff; border-bottom-right-radius: 4px; }
    .msg.bot { align-self: flex-end; background: var(--surface); color: var(--text); border: 1px solid var(--border); border-bottom-left-radius: 4px; }
    .msg img { max-width: 100%; border-radius: 12px; margin-top: 6px; display: block; }

    /* Input Bar */
    .input-wrap { padding: 12px 16px 18px; background: transparent; }
    .input-box {
      background: var(--surface); border: 1px solid var(--border); border-radius: 28px;
      padding: 6px 14px 6px 6px; display: flex; align-items: center; gap: 8px;
      box-shadow: 0 4px 16px rgba(0,0,0,0.06);
    }
    .input-box input {
      flex: 1; border: none; background: transparent; color: var(--text);
      font-size: 15px; outline: none; padding: 8px 4px;
    }
    .send-btn {
      width: 42px; height: 42px; border-radius: 50%; border: none;
      background: var(--accent); color: #fff; font-size: 18px; cursor: pointer;
      display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
  </style>
</head>
<body>
  <header>
    <div class="header-right">
      <button class="menu-btn" onclick="toggleMenu()">☰</button>
      <div class="header-title">
        <h1 id="modeTitle">💬 چټ</h1>
        <p id="modeSub">له محترم ښاغلي انجینر توراب عرفان سره خبرې وکړئ</p>
      </div>
    </div>
    <select id="langSelect">
      <option value="پښتو">پښتو</option>
      <option value="انګلیسي">انګلیسي</option>
      <option value="دري">دري</option>
      <option value="عربي">عربي</option>
      <option value="اردو">اردو</option>
    </select>
  </header>

  <div class="overlay" id="overlay" onclick="toggleMenu()"></div>
  <aside id="sidebar">
    <div>
      <div class="brand">
        <span class="brand-name">Turab Erfan</span>
        <div class="brand-icon">✦</div>
      </div>
      <div class="nav-list">
        <button class="nav-item active" data-mode="chat" onclick="setMode('chat')">💬 چټ</button>
        <button class="nav-item" data-mode="translate" onclick="setMode('translate')">🌍 ژباړه</button>
        <button class="nav-item" data-mode="write" onclick="setMode('write')">✍️ لیکل</button>
        <button class="nav-item" data-mode="image" onclick="setMode('image')">🎨 انځور</button>
        <button class="nav-item" data-mode="qa" onclick="setMode('qa')">🧠 پوښتنې او ځوابونه</button>
        <a class="nav-item support" href="https://wa.me/93777179674" target="_blank" rel="noopener">📞 له سپورټ ټیم سره رابطه</a>
      </div>
    </div>
    <div class="sidebar-footer">
      <button class="footer-btn" onclick="toggleTheme()">🌗 رنګ</button>
      <button class="footer-btn" onclick="clearChat()">🗑️ پاکول</button>
    </div>
  </aside>

  <main id="chatArea"></main>

  <div class="input-wrap">
    <div class="input-box">
      <input type="text" id="userInput" placeholder="خپله پوښتنه ولیکئ..." onkeydown="if(event.key==='Enter') sendMessage()">
      <button class="send-btn" onclick="sendMessage()">➤</button>
    </div>
  </div>

  <script>
    const MODES = {
      chat: {
        title: "💬 چټ",
        sub: "له محترم ښاغلي انجینر توراب عرفان سره خبرې وکړئ",
        placeholder: "خپله پوښتنه ولیکئ...",
        examples: [
          "سلامونه، څنګه یې؟",
          "د ژوند د بریا لپاره درې مهمې لارې کومې دي؟",
          "د افغانستان په اړه لنډ معلومات راکړه"
        ]
      },
      qa: {
        title: "🧠 پوښتنې او ځوابونه",
        sub: "د هر موضوع په اړه چټک ځوابونه",
        placeholder: "پوښتنه وکړئ...",
        examples: [
          "د اسلام څو بناوې دي؟",
          "د افغانستان اسلامي امارت کله رامنځته شو؟",
          "افغانستان څو ولایتونه لري؟",
          "افغانستان څومره مساحت لري؟"
        ]
      },
      image: {
        title: "🎨 انځور",
        sub: "د AI په مرسته انځور جوړول",
        placeholder: "هغه انځور تشریح کړئ چې غواړئ...",
        examples: [
          "د امیر المومنین ملا محمد عمر مجاهد رحمه الله عکس",
          "د افغانستان غرنۍ سیمې عکس",
          "د زرمت ولسوالۍ ښایسته عکس"
        ]
      },
      write: {
        title: "✍️ لیکل",
        sub: "مقاله، لیک، شعر او نور",
        placeholder: "څه ولیکم؟",
        examples: [
          "د زرمت په اړه مقاله ولیکه",
          "د یو شرکت په اړه رسمي ایمیل ولیکه",
          "د سوشل مډیا په اړه دقیق معلومات"
        ]
      },
      translate: {
        title: "🌍 ژباړه",
        sub: "په هره ژبه ژباړه",
        placeholder: "هغه متن ولیکئ چې ژباړل یې غواړئ...",
        examples: [
          "زه جهاد ته ځم",
          "Hello, how are you today?",
          "زه خروار ولسوالۍ ته ځم"
        ]
      }
    };

    let currentMode = "chat";

    function toggleMenu() {
      document.getElementById("sidebar").classList.toggle("open");
      document.getElementById("overlay").classList.toggle("show");
    }

    function toggleTheme() {
      document.body.classList.toggle("dark");
      toggleMenu();
    }

    function setMode(mode) {
      currentMode = mode;
      const cfg = MODES[mode];
      document.getElementById("modeTitle").textContent = cfg.title;
      document.getElementById("modeSub").textContent = cfg.sub;
      document.getElementById("userInput").placeholder = cfg.placeholder;
      document.getElementById("langSelect").style.display = mode === "translate" ? "block" : "none";

      document.querySelectorAll(".nav-item[data-mode]").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.mode === mode);
      });

      renderWelcome();
      if (document.getElementById("sidebar").classList.contains("open")) toggleMenu();
    }

    function renderWelcome() {
      const cfg = MODES[currentMode];
      const chatArea = document.getElementById("chatArea");
      chatArea.innerHTML = \`
        <div class="welcome">
          <div class="orb"></div>
          <h2>Turab Erfan</h2>
          <p>\${cfg.sub}. لاندې یو مثال وټاکئ یا خپله پوښتنه ولیکئ.</p>
          <div class="examples">
            \${cfg.examples.map(ex => \`<button class="ex-btn" onclick="useExample(this.textContent)">\${ex}</button>\`).join("")}
          </div>
        </div>
      \`;
    }

    function clearChat() {
      renderWelcome();
      toggleMenu();
    }

    function useExample(text) {
      document.getElementById("userInput").value = text;
      sendMessage();
    }

    function appendMsg(text, sender, imageUrl = null) {
      const chatArea = document.getElementById("chatArea");
      const welcome = chatArea.querySelector(".welcome");
      if (welcome) welcome.remove();

      const div = document.createElement("div");
      div.className = "msg " + sender;
      if (text) div.textContent = text;
      if (imageUrl) {
        const img = document.createElement("img");
        img.src = imageUrl;
        img.alt = "Generated Image";
        div.appendChild(img);
      }
      chatArea.appendChild(div);
      chatArea.scrollTop = chatArea.scrollHeight;
      return div;
    }

    async function sendMessage() {
      const input = document.getElementById("userInput");
      const text = input.value.trim();
      if (!text) return;

      input.value = "";
      appendMsg(text, "user");
      const loading = appendMsg("لږ صبر وکړئ...", "bot");

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: text,
            mode: currentMode,
            lang: document.getElementById("langSelect").value
          })
        });
        const data = await res.json();
        loading.remove();
        if (data.error) {
          appendMsg("❌ " + data.error, "bot");
        } else if (data.imageUrl) {
          appendMsg("", "bot", data.imageUrl);
        } else {
          appendMsg(data.reply, "bot");
        }
      } catch (e) {
        loading.textContent = "❌ له سرور سره اړیکه پرې شوه.";
      }
    }

    renderWelcome();
  </script>
</body>
</html>`; 
