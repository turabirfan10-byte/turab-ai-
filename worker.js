const CHAT_HTML = `<!DOCTYPE html>
<html lang="ps" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Turab Erfan AI</title>
  <style>
    * { box-sizing: border-box; font-family: Tahoma, Arial, sans-serif; }
    body { margin: 0; background: #f5f7fb; color: #111827; display: flex; flex-direction: column; height: 100vh; }
    header { background: #ffffff; border-bottom: 1px solid #e5e7eb; padding: 12px 16px; display: flex; justify-content: space-between; align-items: center; }
    .title { font-weight: bold; font-size: 16px; }
    .sub { font-size: 12px; color: #6b7280; }
    .clear-btn { background: #fee2e2; color: #991b1b; border: none; padding: 6px 10px; border-radius: 8px; cursor: pointer; font-size: 12px; }
    #chat { flex: 1; overflow-y: auto; padding: 16px; display: flex; flex-direction: column; gap: 10px; }
    .msg { max-width: 85%; padding: 10px 14px; border-radius: 14px; line-height: 1.6; white-space: pre-wrap; word-break: break-word; }
    .user { align-self: flex-start; background: #2563eb; color: #fff; }
    .bot { align-self: flex-end; background: #ffffff; color: #111827; border: 1px solid #e5e7eb; }
    .meta { font-size: 11px; color: #6b7280; margin-top: 4px; }
    form { background: #ffffff; border-top: 1px solid #e5e7eb; padding: 10px; display: flex; gap: 8px; }
    input { flex: 1; padding: 10px 12px; border: 1px solid #d1d5db; border-radius: 10px; font-size: 14px; }
    button.send { background: #2563eb; color: #fff; border: none; padding: 10px 16px; border-radius: 10px; cursor: pointer; font-weight: bold; }
  </style>
</head>
<body>
  <header>
    <div>
      <div class="title">Turab Erfan AI</div>
      <div class="sub">له توراب عرفان AI سره خبرې وکړئ</div>
    </div>
    <button class="clear-btn" type="button" onclick="clearChat()">پاکول</button>
  </header>

  <div id="chat">
    <div class="msg bot">سلامونه! پوښتنه یا پیغام مو ولیکئ.</div>
  </div>

  <form id="chatForm">
    <input id="msgInput" type="text" placeholder="خپله پوښتنه ولیکئ..." autocomplete="off" required />
    <button class="send" type="submit">لېږل</button>
  </form>

  <script>
    const chatEl = document.getElementById("chat");
    const formEl = document.getElementById("chatForm");
    const inputEl = document.getElementById("msgInput");

    function addMessage(text, role, provider = "") {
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
      chatEl.innerHTML = '<div class="msg bot">چټ پاک شو. نوی پیغام ولیکئ.</div>';
    }

    formEl.addEventListener("submit", async (e) => {
      e.preventDefault();
      const text = inputEl.value.trim();
      if (!text) return;

      addMessage(text, "user");
      inputEl.value = "";
      const loadingBox = addMessage("ځواب چمتو کېږي...", "bot");

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: text, lang: "پښتو" })
        });
        const data = await res.json();
        loadingBox.remove();
        addMessage(data.reply || "ځواب ترلاسه نه شو.", "bot", data.provider || "");
      } catch (err) {
        loadingBox.remove();
        addMessage("❌ له سرور سره اړیکه پرې شوه.", "bot");
      }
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
