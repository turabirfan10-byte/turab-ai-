const END_SCRIPT = String.fromCharCode(60, 47, 115, 99, 114, 105, 112, 116, 62);

const RAW_HTML = `<!DOCTYPE html>
<html lang="ps" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Turab Erfan</title>
  <style>
    :root {
      --bg: #f7f8fc;
      --surface: #ffffff;
      --soft: #f3f4f6;
      --text: #111827;
      --muted: #6b7280;
      --border: #e5e7eb;
    }
    body.dark {
      --bg: #0f172a;
      --surface: #1e293b;
      --soft: #273549;
      --text: #f8fafc;
      --muted: #94a3b8;
      --border: #334155;
    }
    * { box-sizing: border-box; font-family: Tahoma, Arial, sans-serif; }
    body {
      margin: 0;
      background: var(--bg);
      color: var(--text);
      display: flex;
      flex-direction: column;
      height: 100vh;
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
    .title { font-weight: bold; font-size: 16px; }
    .sub { font-size: 12px; color: var(--muted); margin-top: 2px; }
    .hdr-right { display: flex; align-items: center; gap: 8px; }
    select {
      background: var(--soft);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 6px 10px;
      font-size: 13px;
    }
    .icon-btn {
      width: 38px;
      height: 38px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      font-size: 18px;
      cursor: pointer;
    }
    #chat {
      flex: 1;
      overflow-y: auto;
      padding: 16px;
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
    }
    .orb {
      width: 110px;
      height: 110px;
      border-radius: 50%;
      background: radial-gradient(circle at 32% 28%, #8b9cf8 0%, #4f46e5 55%, #1e1b4b 100%);
      box-shadow: 0 14px 30px rgba(79, 70, 229, 0.25);
      margin-bottom: 14px;
    }
    .brand { font-size: 26px; font-weight: bold; color: #2563eb; margin-bottom: 8px; }
    body.dark .brand { color: #60a5fa; }
    .wsub { font-size: 13px; color: var(--muted); line-height: 1.6; margin-bottom: 16px; }
    .sug-list { width: 100%; display: flex; flex-direction: column; gap: 10px; }
    .sug-btn {
      width: 100%;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 12px 14px;
      font-size: 14px;
      color: var(--text);
      cursor: pointer;
    }
    .msg {
      max-width: 85%;
      padding: 11px 14px;
      border-radius: 16px;
      line-height: 1.65;
      white-space: pre-wrap;
      word-break: break-word;
      font-size: 14px;
    }
    .user { align-self: flex-start; background: #4f46e5; color: #fff; }
    .bot { align-self: flex-end; background: var(--surface); color: var(--text); border: 1px solid var(--border); }
    .meta { font-size: 11px; color: var(--muted); margin-top: 6px; }
    .prev-img { max-width: 210px; border-radius: 10px; display: block; margin-bottom: 6px; }
    #attBar { padding: 0 16px 6px; display: none; gap: 8px; flex-wrap: wrap; font-size: 12px; }
    #attBar.show { display: flex; }
    .chip {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 4px 10px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .chip button { border: none; background: none; color: #ef4444; cursor: pointer; font-weight: bold; }
    .bottom { padding: 8px 14px 14px; background: var(--bg); }
    .tools { display: flex; gap: 8px; margin-bottom: 8px; overflow-x: auto; }
    .tbtn {
      background: var(--surface);
      border: 1px solid var(--border);
      color: var(--text);
      border-radius: 12px;
      padding: 6px 10px;
      font-size: 12px;
      cursor: pointer;
      white-space: nowrap;
    }
    .tbtn.calling { background: #dc2626; color: #fff; border-color: #dc2626; }
    form {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 24px;
      padding: 6px 8px 6px 14px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    #inp {
      flex: 1;
      border: none;
      outline: none;
      background: transparent;
      font-size: 14px;
      color: var(--text);
    }
    #sendBtn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: none;
      background: #3b82f6;
      color: #fff;
      font-size: 16px;
      cursor: pointer;
    }
    #backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.45);
      display: none;
      z-index: 40;
    }
    #backdrop.open { display: block; }
    #drawer {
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
      padding: 16px 14px;
      transition: right 0.2s ease;
    }
    #drawer.open { right: 0; }
    .dbrand { font-size: 20px; font-weight: bold; color: #2563eb; margin-bottom: 14px; }
    body.dark .dbrand { color: #60a5fa; }
    .navs { display: flex; flex-direction: column; gap: 6px; }
    .nbtn {
      width: 100%;
      border: none;
      background: transparent;
      color: var(--text);
      padding: 11px 12px;
      border-radius: 12px;
      font-size: 14px;
      font-weight: bold;
      text-align: right;
      cursor: pointer;
    }
    .nbtn.active { background: rgba(59, 130, 246, 0.14); color: #2563eb; }
    .wa-link {
      margin-top: 10px;
      display: block;
      text-decoration: none;
      background: #dcfce7;
      color: #166534;
      border: 1px solid #bbf7d0;
      padding: 11px 12px;
      border-radius: 12px;
      font-size: 14px;
      font-weight: bold;
      text-align: right;
    }
    .dfoot { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding-top: 10px; border-top: 1px solid var(--border); }
    .fbtn {
      background: var(--soft);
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
    <div>
      <div id="pTitle" class="title">چټ</div>
      <div id="pSub" class="sub">له محترم ښاغلي انجنیر توراب عرفان سره خبرې وکړئ</div>
    </div>
    <div class="hdr-right">
      <select id="langSel" style="display:none;">
        <option value="پښتو">پښتو</option>
        <option value="دری">دری</option>
        <option value="انګلیسي">انګلیسي</option>
        <option value="عربي">عربي</option>
        <option value="اردو">اردو</option>
      </select>
      <button id="menuOpen" class="icon-btn" type="button">☰</button>
    </div>
  </header>

  <div id="chat"></div>
  <div id="attBar"></div>

  <div class="bottom">
    <div class="tools">
      <button id="btnImg" class="tbtn" type="button">🖼️ عکس اپلوډ</button>
      <button id="btnAud" class="tbtn" type="button">🎵 وایس/فایل ژباړه</button>
      <button id="btnCall" class="tbtn" type="button">📞 زنګ / خبرې</button>
    </div>
    <input id="inImg" type="file" accept="image/*" style="display:none;" />
    <input id="inAud" type="file" accept="audio/*,.txt,.md,.json,.csv" style="display:none;" />
    <form id="form">
      <input id="inp" type="text" placeholder="خپله پوښتنه ولیکئ..." autocomplete="off" />
      <button id="sendBtn" type="submit">➤</button>
    </form>
  </div>

  <div id="backdrop"></div>
  <aside id="drawer">
    <div>
      <div class="dbrand">Turab Erfan ✦</div>
      <div class="navs">
        <button class="nbtn active" type="button" data-m="chat">💬 چټ</button>
        <button class="nbtn" type="button" data-m="translate">🌐 ژباړه</button>
        <button class="nbtn" type="button" data-m="write">✍️ لیکل</button>
        <button class="nbtn" type="button" data-m="image">🎨 انځور</button>
        <button class="nbtn" type="button" data-m="qa">🧠 پوښتنې او ځوابونه</button>
      </div>
      <a class="wa-link" href="https://wa.me/93777179674" target="_blank" rel="noopener noreferrer">📞 له سپورټ ټیم سره رابطه (0093777179674)</a>
    </div>
    <div class="dfoot">
      <button id="btnClear" class="fbtn" type="button">🗑️ پاکول</button>
      <button id="btnTheme" class="fbtn" type="button">◐ رنګ</button>
    </div>
  </aside>

  <script>
    var CFG = {
      chat: {
        t: "چټ",
        s: "له محترم ښاغلي انجنیر توراب عرفان سره خبرې وکړئ",
        ws: "له محترم ښاغلي انجنیر توراب عرفان سره خبرې وکړئ. لاندې یو مثال وټاکئ یا خپله پوښتنه ولیکئ.",
        ph: "خپله پوښتنه ولیکئ...",
        l: false,
        q: ["سلامونه، څنګه یی؟", "د ژوند د بریا لپاره درې مهمې لارې کومې دي؟", "د افغانستان په اړه لنډ معلومات راکړه"]
      },
      translate: {
        t: "ژباړه",
        s: "په هره ژبه ژباړه",
        ws: "په هره ژبه ژباړه. لاندې یو مثال وټاکئ یا خپله پوښتنه ولیکئ.",
        ph: "هغه متن ولیکئ چې ژباړل یې غواړئ...",
        l: true,
        q: ["زه جهاد ته ځم", "Hello, how are you today?", "زه خروار ولسوالي ته ځم"]
      },
      write: {
        t: "لیکل",
        s: "مقاله، لیک، شعر او نور",
        ws: "مقاله، لیک، شعر او نور. لاندې یو مثال وټاکئ یا خپله پوښتنه ولیکئ.",
        ph: "څه ولیکم؟",
        l: false,
        q: ["د زرمت په اړه مقاله ولیکه", "د یو شرکت په اړه رسمي ایمیل ولیکه", "د سوشل مدیا په اړه دقیق معلومات"]
      },
      image: {
        t: "انځور",
        s: "د AI په مرسته انځور جوړول",
        ws: "د AI په مرسته انځور جوړول. لاندې یو مثال وټاکئ یا خپله پوښتنه ولیکئ.",
        ph: "هغه انځور تشریح کړئ چې غواړئ...",
        l: false,
        q: ["د امیر المومنین ملا محمد عمر مجاهد رحمه الله عکس", "د افغانستان غرنۍ سیمې عکس", "د زرمت ولسوالۍ ښایسته عکس"]
      },
      qa: {
        t: "پوښتنې او ځوابونه",
        s: "د هر موضوع په اړه چټک ځوابونه",
        ws: "د هر موضوع په اړه چټک ځوابونه. لاندې یو مثال وټاکئ یا خپله پوښتنه ولیکئ.",
        ph: "پوښتنه وکړئ...",
        l: false,
        q: ["د اسلام څو بناوې دي؟", "د افغانستان اسلامي امارت کله رامنځته شو؟", "افغانستان څو ولایتونه لري؟", "افغانستان څومره مساحت لري؟"]
      }
    };

    var mode = "chat";
    var hist = { chat: [], translate: [], write: [], image: [], qa: [] };
    var pImg = null;
    var pFile = "";
    var calling = false;
    var rec = null;

    var chatEl = document.getElementById("chat");
    var formEl = document.getElementById("form");
    var inpEl = document.getElementById("inp");
    var pTitleEl = document.getElementById("pTitle");
    var pSubEl = document.getElementById("pSub");
    var langSelEl = document.getElementById("langSel");
    var drawerEl = document.getElementById("drawer");
    var backdropEl = document.getElementById("backdrop");
    var attBarEl = document.getElementById("attBar");
    var btnCallEl = document.getElementById("btnCall");
    var inImgEl = document.getElementById("inImg");
    var inAudEl = document.getElementById("inAud");

    function setDrawer(open) {
      drawerEl.className = open ? "open" : "";
      backdropEl.className = open ? "open" : "";
    }

    function renderAtt() {
      attBarEl.innerHTML = "";
      var any = false;
      if (pImg) {
        any = true;
        var c1 = document.createElement("div");
        c1.className = "chip";
        var s1 = document.createElement("span");
        s1.textContent = "🖼️ " + pImg.name;
        var x1 = document.createElement("button");
        x1.type = "button";
        x1.textContent = "×";
        x1.onclick = function () { pImg = null; renderAtt(); };
        c1.appendChild(s1);
        c1.appendChild(x1);
        attBarEl.appendChild(c1);
      }
      if (pFile) {
        any = true;
        var c2 = document.createElement("div");
        c2.className = "chip";
        var s2 = document.createElement("span");
        s2.textContent = "🎵 " + pFile.slice(0, 26);
        var x2 = document.createElement("button");
        x2.type = "button";
        x2.textContent = "×";
        x2.onclick = function () { pFile = ""; renderAtt(); };
        c2.appendChild(s2);
        c2.appendChild(x2);
        attBarEl.appendChild(c2);
      }
      attBarEl.className = any ? "show" : "";
    }

    inImgEl.onchange = function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        pImg = { name: f.name, url: r.result, mime: f.type || "image/jpeg" };
        renderAtt();
      };
      r.readAsDataURL(f);
      e.target.value = "";
    };

    inAudEl.onchange = function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      var lg = langSelEl.value || "پښتو";
      if (f.type && f.type.indexOf("audio/") === 0) {
        pFile = "غږیز فایل (" + f.name + ") د " + lg + " ژباړې لپاره.";
        renderAtt();
      } else {
        f.text().then(function (txt) {
          pFile = "فایل (" + f.name + ") د " + lg + " ژباړې لپاره:\n" + txt.slice(0, 1800);
          renderAtt();
        });
      }
      e.target.value = "";
    };

    function speak(t) {
      if (!("speechSynthesis" in window)) return;
      try {
        window.speechSynthesis.cancel();
        var u = new SpeechSynthesisUtterance(t);
        u.lang = "ps-AF";
        window.speechSynthesis.speak(u);
      } catch (e) {}
    }

    btnCallEl.onclick = function () {
      var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        pushMsg("په دې براوزر کې ژوندی غږیز زنګ نشته؛ متن یا غږیز فایل وکاروئ.", "bot", "", "");
        return;
      }
      if (!calling) {
        calling = true;
        btnCallEl.className = "tbtn calling";
        btnCallEl.textContent = "📴 زنګ بندول";
        rec = new SR();
        rec.lang = "ps-AF";
        rec.interimResults = false;
        rec.onresult = function (ev) {
          var sp = (ev.results && ev.results[0] && ev.results[0][0] && ev.results[0][0].transcript) || "";
          if (sp.trim()) sendMsg(sp.trim(), true);
        };
        rec.onend = function () {
          if (calling && rec) { try { rec.start(); } catch (e) {} }
        };
        try { rec.start(); } catch (e) {}
      } else {
        calling = false;
        btnCallEl.className = "tbtn";
        btnCallEl.textContent = "📞 زنګ / خبرې";
        if (rec) { try { rec.stop(); } catch (e) {} }
        if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
      }
    };

    function makeBubble(text, role, prov, imgUrl) {
      var d = document.createElement("div");
      d.className = "msg " + role;
      if (imgUrl) {
        var im = document.createElement("img");
        im.src = imgUrl;
        im.className = "prev-img";
        d.appendChild(im);
      }
      var tx = document.createElement("div");
      tx.textContent = text;
      d.appendChild(tx);
      if (prov && role === "bot") {
        var m = document.createElement("div");
        m.className = "meta";
        m.textContent = "سرچینه: " + prov;
        d.appendChild(m);
      }
      return d;
    }

    function pushMsg(text, role, prov, imgUrl) {
      var w = document.getElementById("welcome");
      if (w) w.remove();
      hist[mode].push({ t: text, r: role, p: prov || "", i: imgUrl || "" });
      chatEl.appendChild(makeBubble(text, role, prov || "", imgUrl || ""));
      chatEl.scrollTop = chatEl.scrollHeight;
    }

    function drawView() {
      var c = CFG[mode];
      pTitleEl.textContent = c.t;
      pSubEl.textContent = c.s;
      inpEl.placeholder = c.ph;
      langSelEl.style.display = c.l ? "inline-block" : "none";

      var ns = document.querySelectorAll(".nbtn");
      for (var k = 0; k < ns.length; k++) {
        ns[k].className = ns[k].getAttribute("data-m") === mode ? "nbtn active" : "nbtn";
      }

      chatEl.innerHTML = "";
      var arr = hist[mode];
      if (!arr.length) {
        var w = document.createElement("div");
        w.id = "welcome";
        var orb = document.createElement("div");
        orb.className = "orb";
        var br = document.createElement("div");
        br.className = "brand";
        br.textContent = "Turab Erfan";
        var ws = document.createElement("div");
        ws.className = "wsub";
        ws.textContent = c.ws;
        var sl = document.createElement("div");
        sl.className = "sug-list";
        for (var i = 0; i < c.q.length; i++) {
          (function (qt) {
            var b = document.createElement("button");
            b.type = "button";
            b.className = "sug-btn";
            b.textContent = qt;
            b.onclick = function () { sendMsg(qt, false); };
            sl.appendChild(b);
          })(c.q[i]);
        }
        w.appendChild(orb);
        w.appendChild(br);
        w.appendChild(ws);
        w.appendChild(sl);
        chatEl.appendChild(w);
      } else {
        for (var j = 0; j < arr.length; j++) {
          chatEl.appendChild(makeBubble(arr[j].t, arr[j].r, arr[j].p, arr[j].i));
        }
        chatEl.scrollTop = chatEl.scrollHeight;
      }
    }

    function sendMsg(text, doSpeak) {
      var cl = String(text || "").trim();
      var img = pImg;
      var fl = pFile;
      if (!cl && !img && !fl) return;

      var parts = [];
      if (cl) parts.push(cl);
      if (fl) parts.push(fl);
      if (img) parts.push("عکس (" + img.name + ") اپلوډ شو. منځپانګه یا متن یې وګورئ او ځواب ورکړئ.");
      var prompt = parts.join("\n\n");

      var showTxt = cl || (img ? "عکس ولېږل شو" : "فایل د ژباړې لپاره ولېږل شو");
      var showImg = img ? img.url : "";

      pushMsg(showTxt, "user", "", showImg);
      pImg = null;
      pFile = "";
      renderAtt();

      var ld = makeBubble("ځواب چمتو کېږي...", "bot", "", "");
      chatEl.appendChild(ld);
      chatEl.scrollTop = chatEl.scrollHeight;

      var b64 = img && img.url ? (img.url.split(",")[1] || "") : "";
      var mime = img ? img.mime : "";

      fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: prompt,
          mode: mode,
          lang: langSelEl.value || "پښتو",
          imageBase64: b64,
          imageMimeType: mime
        })
      })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          ld.remove();
          var rep = (d && d.reply) ? d.reply : "ځواب ترلاسه نه شو.";
          var pv = (d && d.provider) ? d.provider : "";
          pushMsg(rep, "bot", pv, "");
          if (doSpeak || calling) speak(rep);
        })
        .catch(function () {
          ld.remove();
          pushMsg("❌ له سرور سره اړیکه پرې شوه.", "bot", "", "");
        });
    }

    document.getElementById("menuOpen").onclick = function () { setDrawer(true); };
    backdropEl.onclick = function () { setDrawer(false); };
    document.getElementById("btnImg").onclick = function () { inImgEl.click(); };
    document.getElementById("btnAud").onclick = function () { inAudEl.click(); };
    document.getElementById("btnClear").onclick = function () {
      hist[mode] = [];
      setDrawer(false);
      drawView();
    };
    document.getElementById("btnTheme").onclick = function () {
      document.body.classList.toggle("dark");
    };

    var navBtns = document.querySelectorAll(".nbtn");
    for (var mIdx = 0; mIdx < navBtns.length; mIdx++) {
      navBtns[mIdx].onclick = function () {
        mode = this.getAttribute("data-m");
        setDrawer(false);
        drawView();
      };
    }

    formEl.onsubmit = function (e) {
      e.preventDefault();
      var v = inpEl.value.trim();
      if (!v && !pImg && !pFile) return;
      inpEl.value = "";
      sendMsg(v, false);
    };

    drawView();
  </script>
</body>
</html>`;

const CHAT_HTML = RAW_HTML.split("</script>").join(END_SCRIPT);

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
