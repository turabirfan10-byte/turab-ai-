async function generateReplyWithFallback(prompt, systemInstruction, env) {
  const errors = [];

  // ۱. لومړی انتخاب: Gemini (د زیاتو پوښتنو لپاره gemini-3.5-flash-lite لومړی)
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

  // ۲. دوهم انتخاب (بیک‌اپ ۱): Groq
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

  // ۳. درېیم انتخاب (بیک‌اپ ۲): OpenRouter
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

    return new Response("Turab Erfan AI Worker is running.", {
      status: 200,
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    });
  }
}; 
