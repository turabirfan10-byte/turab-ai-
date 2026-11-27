const CHAT_HTML = `<!DOCTYPE html>
<html lang="ps" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Turab Erfan</title>
  <style>
    * { box-sizing: border-box; font-family: Tahoma, Arial, sans-serif; }
    body {
      margin: 0;
      background: #f7f8fc;
      color: #111827;
      display: flex;
      flex-direction: column;
      height: 100vh;
    }
    header {
      background: #ffffff;
      border-bottom: 1px solid #eceef4;
      padding: 12px 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .header-title { font-weight: bold; font-size: 16px; color: #111827; }
    .header-sub { font-size: 12px; color: #6b7280; margin-top: 2px; }
    .header-actions { display: flex; gap: 8px; align-items: center; }
    .clear-btn {
      background: #f3f4f6;
      color: #374151;
      border: 1px solid #e5e7eb;
      padding: 6px 10px;
      border-radius: 8px;
      cursor: pointer;
      font-size: 12px;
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
      padding: 10px 4px;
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
      font-size: 24px;
      font-weight: bold;
      color: #111827;
      margin-bottom: 8px;
    }
    .welcome-sub {
      font-size: 13px;
      color: #6b7280;
      line-height: 1.6;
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
      background: #ffffff;
      border: 1px solid #e5e7eb;
      border-radius: 14px;
      padding: 13px 16px;
      font-size: 14px;
      color: #1f2937;
      cursor: pointer;
      text-align: center;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.03);
      transition: background 0.15s ease;
    }
    .suggestion-btn:hover { background: #f3f4f6; }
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
      background: #4f46e5;
      color: #ffffff;
      border-bottom-right-radius: 4px;
    }
    .bot {
      align-self: flex-end;
      background: #ffffff;
      color: #111827;
      border: 1px solid #e5e7eb;
      border-bottom-left-radius: 4px;
    }
    .meta {
      font-size: 11px;
      color: #6b7280;
      margin-top: 6px;
    }
    .input-wrap {
      background: #f7f8fc;
      padding: 10px 14px 14px;
    }
    form {
      background: #ffffff;
      border: 1px solid #e5e7eb;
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
      color: #111827;
      padding: 6px 4px;
    }
    button.send {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: #3b82f6;
      color: #ffffff;
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      flex-shrink: 0;
    }
  </style>
</head>
<body>
  <header>
    <div>
      <div class="header-title">چټ</div>
      <div class="header-sub">له محترم ښاغلي انجنیر توراب عرفان سره خبرې وکړئ</div>
    </div>
    <div class="header-actions">
      <button class="clear-btn" type="button" onclick="clearChat()">نوی چټ</button>
    </div>
  </header>

  <div id="chat">
    <div id="welcome">
      <div class="orb"></div>
      <div class="brand-name">Turab Erfan</div>
      <div class="welcome-sub">له محترم ښاغلي انجنیر توراب عرفان سره خبرې وکړئ. لاندې یو مثال وټاکئ یا خپله پوښتنه ولیکئ.</div>
      <div class="suggestions">
        <button class="suggestion-btn" type="button" onclick="sendQuick('سلامونه، څنګه یی؟')">سلامونه، څنګه یی؟</button>
        <button class="suggestion-btn" type="button" onclick="sendQuick('د ژوند د بریا لپاره درې مهمې لارې کومې دي؟')">د ژوند د بریا لپاره درې مهمې لارې کومې دي؟</button>
        <button class="suggestion-btn" type="button" onclick="sendQuick('د افغانستان په اړه لنډ معلومات راکړه')">د افغانستان په اړه لنډ معلومات راکړه</button>
      </div>
    </div>
  </div>

  <div class="input-wrap">
    <form id="chatForm">
      <input id="msgInput" type="text" placeholder="خپله پوښتنه ولیکئ..." autocomplete="off" required />
      <button class="send" type="submit" aria-label="لېږل">➤</button>
    </form>
  </div>

  <script>
    const chatEl = document.getElementById("chat");
    const formEl = document.getElementById("chatForm");
    const inputEl = document.getElementById("msgInput");

    const initialWelcomeHTML = document.getElementById("welcome").outerHTML;

    function removeWelcomeIfPresent() {
      const w = document.getElementById("welcome");
      if (w) w.remove();
    }

    function addMessage(text, role, provider = "") {
      removeWelcomeIfPresent();
      const box = document.createElement("div");
      box.className = "msg " + role;
      box.textContent = text;
      if (provider && role === "bot") {
        const m = document.createElement("div");
        m.className = "meta";
        m.textContent = "سرچینه: " + provider;
        box.appendChild(m);
      }
      chatEl.appendChild(box);
      chatEl.scrollTop = chatEl.scrollHeight;
      return box;
    }

    function clearChat() {
      chatEl.innerHTML = initialWelcomeHTML;
    }

    async function sendMessageText(text) {
      const clean = String(text || "").trim();
      if (!clean) return;

      addMessage(clean, "user");
      const loadingBox = addMessage("ځواب چمتو کېږي...", "bot");

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: clean, lang: "پښتو" })
        });
        const data = await res.json();
        loadingBox.remove();
        addMessage(data.reply || "ځواب ترلاسه نه شو.", "bot", data.provider || "");
      } catch (err) {
        loadingBox.remove();
        addMessage("❌ له سرور سره اړیکه پرې شوه.", "bot");
      }
    }

    function sendQuick(text) {
      sendMessageText(text);
    }

    formEl.addEventListener("submit", async (e) => {
      e.preventDefault();
      const text = inputEl.value.trim();
      if (!text) return;
      inputEl.value = "";
      await sendMessageText(text);
    });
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

        const systemPrompt = `تاسو د توراب عرفان (Turab Erfan AI) هوښیار مرستیال یاست. ځوابونه واضح، ګټور او په ${lang || "پښتو"} ژبه ورکړئ${mode ? ` (حالت: ${mode})` : ""}.`;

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
