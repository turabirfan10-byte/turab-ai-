const SYS = {
  chat: "ته د Turab Erfan AI مرستیال یې. په هماغه ژبه ځواب ورکړه چې کارن یې لیکي (ډېری وخت پښتو). ځواب دې دقیق، روښانه او دوستانه وي.",
  tr: "ته یو مسلکي ژباړونکی یې. یوازې ژباړه ورکړه، بې له تشریح او اضافي خبرو.",
  wr: "ته یو ماهر لیکوال یې. هغه څه ولیکه چې کارن یې غواړي، په ښکلې، منظمې او طبیعي ژبه، او په هماغه ژبه چې کارن یې کاروي.",
  qa: "ته د پوښتنو او ځوابونو متخصص یې. ځواب دې لنډ، سم او په ټکو کې وي؛ که اړتیا وي لنډ مثال هم ورکړه. په هماغه ژبه ځواب ورکړه چې پوښتنه پکې شوې.",
  im: 'Create a beautiful, detailed, colorful SVG illustration (viewBox="0 0 512 512", gradients allowed, no text, no scripts, no external images) of what the user describes. Reply with ONLY the <svg>...</svg> code and nothing else.',
};

const json = (code, obj) =>
  new Response(JSON.stringify(obj), {
    status: code,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });

const HTML = `<!DOCTYPE html>
<html lang="ps" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Turab Erfan AI</title>
<style>
:root{--bg:#f6f5fb;--panel:#fff;--ink:#1a1833;--mute:#6b6a85;--line:#e6e4f2;--a:#6d4aff;--b:#00b7c7;--bot:#fff;--usr:linear-gradient(135deg,#6d4aff,#8f6bff);--sh:0 8px 30px rgba(60,40,140,.10);box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#0d0c1a;--panel:#171528;--ink:#efeefc;--mute:#9a98b8;--line:#2a2748;--bot:#1d1a33;--sh:0 8px 30px rgba(0,0,0,.4)}}
:root[data-theme="dark"]{--bg:#0d0c1a;--panel:#171528;--ink:#efeefc;--mute:#9a98b8;--line:#2a2748;--bot:#1d1a33;--sh:0 8px 30px rgba(0,0,0,.4)}
html,body{height:100%;margin:0}
body{background:var(--bg);color:var(--ink);font-family:"Noto Naskh Arabic","Segoe UI",Tahoma,system-ui,sans-serif;display:flex;overflow:hidden}
body::before{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);background:var(--bg);z-index:10}
*{box-sizing:border-box}
aside{width:270px;background:var(--panel);border-left:1px solid var(--line);display:flex;flex-direction:column;padding:18px 14px;gap:6px;transition:transform .3s;z-index:5}
.logo{display:flex;align-items:center;gap:10px;font-weight:800;font-size:20px;padding:4px 8px 16px;direction:ltr;justify-content:flex-end}
.logo i{width:38px;height:38px;border-radius:12px;background:linear-gradient(135deg,var(--a),var(--b));display:grid;place-items:center;color:#fff;font-style:normal;font-size:20px;box-shadow:0 6px 18px rgba(109,74,255,.4)}
nav button{all:unset;box-sizing:border-box;width:100%;display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:14px;cursor:pointer;color:var(--mute);font-size:16px;transition:.2s}
nav button:hover{background:var(--bg);color:var(--ink)}
nav button.on{background:linear-gradient(135deg,rgba(109,74,255,.15),rgba(0,183,199,.12));color:var(--a);font-weight:700}
nav button span{font-size:20px}
.foot{margin-top:auto;display:flex;gap:8px}
.foot button{flex:1;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:12px;padding:10px;cursor:pointer;font:inherit;font-size:14px}
main{flex:1;display:flex;flex-direction:column;min-width:0;height:100%}
header{display:flex;align-items:center;gap:12px;padding:14px 20px;border-bottom:1px solid var(--line);background:var(--panel)}
header h2{margin:0;font-size:18px;flex:1}
header small{color:var(--mute);display:block;font-weight:400;font-size:13px;margin-top:2px}
#burger{display:none;border:0;background:var(--bg);color:var(--ink);width:40px;height:40px;border-radius:12px;font-size:20px;cursor:pointer}
select{border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:10px;padding:8px;font:inherit;font-size:14px}
#log{flex:1;overflow-y:auto;padding:22px 20px;display:flex;flex-direction:column;gap:14px;scroll-behavior:smooth}
.hero{margin:auto;text-align:center;max-width:520px;padding:20px}
.hero .orb{width:84px;height:84px;margin:0 auto 18px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#b9a6ff,var(--a) 50%,var(--b));box-shadow:0 0 60px rgba(109,74,255,.5);animation:f 4s ease-in-out infinite}
@keyframes f{50%{transform:translateY(-8px) scale(1.04)}}
.hero h1{margin:0 0 8px;font-size:26px;background:linear-gradient(90deg,var(--a),var(--b));-webkit-background-clip:text;background-clip:text;color:transparent}
.hero p{color:var(--mute);margin:0 0 18px;line-height:1.8}
.chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.chips button{border:1px solid var(--line);background:var(--panel);color:var(--ink);border-radius:999px;padding:9px 15px;cursor:pointer;font:inherit;font-size:14px;transition:.2s}
.chips button:hover{border-color:var(--a);color:var(--a);transform:translateY(-2px)}
.msg{max-width:min(720px,88%);padding:13px 17px;border-radius:20px;line-height:1.9;white-space:pre-wrap;word-wrap:break-word;box-shadow:var(--sh);animation:in .3s}
@keyframes in{from{opacity:0;transform:translateY(8px)}}
.msg.u{align-self:flex-start;background:var(--usr);color:#fff;border-bottom-right-radius:6px}
.msg.b{align-self:flex-end;background:var(--bot);border:1px solid var(--line);border-bottom-left-radius:6px}
.msg img{display:block;width:100%;max-width:420px;border-radius:14px;background:#fff}
.msg .dl{margin-top:10px;border:0;border-radius:10px;padding:8px 14px;background:var(--a);color:#fff;cursor:pointer;font:inherit;font-size:14px}
.dots{display:inline-flex;gap:5px}.dots i{width:7px;height:7px;border-radius:50%;background:var(--a);animation:d 1s infinite}.dots i:nth-child(2){animation-delay:.15s}.dots i:nth-child(3){animation-delay:.3s}
@keyframes d{50%{transform:translateY(-6px);opacity:.4}}
form{display:flex;gap:10px;padding:14px 20px 18px;background:var(--bg)}
.box{flex:1;display:flex;align-items:flex-end;gap:8px;background:var(--panel);border:1px solid var(--line);border-radius:22px;padding:8px 8px 8px 14px;box-shadow:var(--sh)}
.box:focus-within{border-color:var(--a)}
textarea{flex:1;border:0;outline:0;resize:none;background:transparent;color:var(--ink);font:inherit;font-size:16px;max-height:140px;padding:8px 6px;line-height:1.6}
.box button{border:0;width:42px;height:42px;border-radius:50%;cursor:pointer;font-size:18px;flex:none}
#send{background:linear-gradient(135deg,var(--a),var(--b));color:#fff}
#mic{background:var(--bg);color:var(--ink)}
#send:disabled{opacity:.5}
#scrim{display:none}
@media (max-width:760px){
aside{position:fixed;inset:0 0 0 auto;transform:translateX(100%);box-shadow:var(--sh)}
aside.open{transform:none}
#burger{display:block}
#scrim.show{display:block;position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:4}
.msg{max-width:94%}
}
</style>
</head>
<body>
<aside id="side">
  <div class="logo"><span>Turab Erfan</span><i>✦</i></div>
  <nav id="nav"></nav>
  <div class="foot"><button id="theme">🌓 رنګ</button><button id="clear">🗑 پاکول</button></div>
</aside>
<div id="scrim"></div>
<main>
  <header>
    <button id="burger" aria-label="مینو">☰</button>
    <h2 id="title"></h2>
    <select id="lang" hidden></select>
  </header>
  <div id="log"></div>
  <form id="f">
    <div class="box">
      <textarea id="in" rows="1"></textarea>
      <button id="send" type="submit" title="لیږل">➤</button>
    </div>
  </form>
</main>
<script>
const $=id=>document.getElementById(id);
const M={
chat:{i:'💬',t:'چټ',d:'له Turab Erfan سره خبرې وکړئ',ph:'خپله پوښتنه ولیکئ…',s:'ته د Turab Erfan AI مرستیال یې. په هماغه ژبه ځواب ورکړه چې کارن یې لیکي (ډېری وخت پښتو). ځواب دې دقیق، روښانه او دوستانه وي.',ex:['ماته د زده کړې یو پلان جوړ کړه','د مصنوعي ځيرکتيا په اړه راته ووایه','یو ښه ورځنی عادت راته وړاندیز کړه']},
tr:{i:'🌍',t:'ژباړه',d:'په هره ژبه ژباړه',ph:'هغه متن ولیکئ چې ژباړل یې غواړئ…',s:'ته یو مسلکي ژباړونکی یې. یوازې ژباړه ورکړه، بې له تشریح او اضافي خبرو.',ex:['Hello, how are you today?','زه پوهنتون ته ځم','Knowledge is power']},
wr:{i:'✍️',t:'لیکل',d:'مقاله، لیک، شعر او نور',ph:'څه ولیکم؟ (لکه: د ښوونکي لپاره د مننې لیک)',s:'ته یو ماهر لیکوال یې. هغه څه ولیکه چې کارن یې غواړي، په ښکلې، منظمې او طبیعي ژبه، او په هماغه ژبه چې کارن یې کاروي.',ex:['د یو شرکت لپاره رسمي ایمیل ولیکه','د کورنۍ په اړه یو لنډ شعر ولیکه','د ښوونځي لپاره یوه لنډه مقاله ولیکه']},
im:{i:'🎨',t:'انځور',d:'د AI په مرسته انځور جوړول',ph:'هغه انځور تشریح کړئ چې غواړئ…',s:'',ex:['د غرونو په منځ کې د لمر لوېدل','یو راکټ چې فضا ته ځي','یو ښکلی ګل په ښیښه کې']},
qa:{i:'🧠',t:'پوښتنې او ځوابونه',d:'د هر موضوع په اړه چټک ځوابونه',ph:'پوښتنه وکړئ…',s:'ته د پوښتنو او ځوابونو متخصص یې. ځواب دې لنډ، سم او په ټکو کې وي؛ که اړتیا وي لنډ مثال هم ورکړه. په هماغه ژبه ځواب ورکړه چې پوښتنه پکې شوې.',ex:['فوتوسنتز څنګه کار کوي؟','د انټرنیټ تاریخ راته لنډ ووایه','ولې اسمان نیلي دی؟']}
};
const L=['پښتو','دري','English','العربية','اردو','हिन्दी','Türkçe','Français','Deutsch','Español','中文'];
let cur='chat',H={},busy=false,ctl=null;
Object.keys(M).forEach(k=>H[k]=[]);
const KEY='te_chats_v1';
function save(){try{localStorage.setItem(KEY,JSON.stringify({H,cur}))}catch(e){}}
try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&o.H){Object.keys(M).forEach(k=>{if(Array.isArray(o.H[k]))H[k]=o.H[k]});if(M[o.cur])cur=o.cur}}catch(e){}
function typeOut(el,text){return new Promise(res=>{const lg=$('log');lg.style.scrollBehavior='auto';let i=0;const st=Math.max(2,Math.ceil(text.length/140));(function t(){i=Math.min(text.length,i+st);el.textContent=text.slice(0,i);lg.scrollTop=lg.scrollHeight;i<text.length?setTimeout(t,16):res()})()})}
const sel=$('lang');L.forEach(l=>sel.add(new Option(l,l)));
const nav=$('nav');
Object.entries(M).forEach(([k,m])=>{const b=document.createElement('button');b.dataset.k=k;b.innerHTML='<span>'+m.i+'</span>'+m.t;b.onclick=()=>go(k);nav.append(b)});
function go(k){cur=k;save();const m=M[k];
 [...nav.children].forEach(b=>b.classList.toggle('on',b.dataset.k===k));
 $('title').innerHTML=m.i+' '+m.t+'<small>'+m.d+'</small>';
 $('in').placeholder=m.ph;sel.hidden=k!=='tr';
 $('side').classList.remove('open');$('scrim').classList.remove('show');
 draw()}
function el(c,t){const d=document.createElement('div');d.className=c;if(t!=null)d.textContent=t;return d}
function draw(){const log=$('log');log.textContent='';const h=H[cur],m=M[cur];
 if(!h.length){const w=el('hero');w.innerHTML='<div class="orb"></div><h1>Turab Erfan</h1><p>'+m.d+'. لاندې یو مثال وټاکئ یا خپله پوښتنه ولیکئ.</p>';
  const c=el('chips');m.ex.forEach(e=>{const b=document.createElement('button');b.textContent=e;b.onclick=()=>{$('in').value=e;$('f').requestSubmit()};c.append(b)});w.append(c);log.append(w);return}
 h.forEach(x=>log.append(bubble(x)));log.scrollTop=log.scrollHeight}
function bubble(x){const d=el('msg '+(x.role==='user'?'u':'b'));if(x.svg)img(d,x.svg);else d.textContent=x.content;return d}
function img(d,svg){d.textContent='';const i=new Image();i.alt='AI';i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);d.append(i);
 const b=document.createElement('button');b.className='dl';b.textContent='⬇ ډاونلوډ';b.onclick=()=>{const a=document.createElement('a');a.href=i.src;a.download='turab-erfan.svg';a.click()};d.append(b)}
function clean(t){const m=t.match(/<svg[\\s\\S]*<\\/svg>/i);if(!m)return null;let s=m[0].replace(/<script[\\s\\S]*?<\\/script>/gi,'').replace(/\\son\\w+\\s*=\\s*("[^"]*"|'[^']*')/gi,'').replace(/<foreignObject[\\s\\S]*?<\\/foreignObject>/gi,'');
 if(!/xmlns=/.test(s))s=s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');return s}
$('f').onsubmit=async e=>{e.preventDefault();const ta=$('in'),text=ta.value.trim();if(!text||busy)return;
 const log=$('log');
 ta.value='';ta.style.height='auto';H[cur].push({role:'user',content:text});save();draw();
 const bot=el('msg b');bot.innerHTML='<span class="dots"><i></i><i></i><i></i></span>';log.append(bot);log.scrollTop=log.scrollHeight;
 busy=true;$('send').disabled=true;ctl=new AbortController();
 const im=cur==='im';
 const msgs=H[cur].slice(-12).map(x=>({role:x.role,content:x.content}));
 try{const res=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},signal:ctl.signal,body:JSON.stringify({mode:cur,lang:sel.value,messages:im?[{role:'user',content:text}]:msgs})});
  const r=await res.json();if(!res.ok)throw {code:res.status===429?'rate_limited':'err',msg:r.error};
  if(!im)await typeOut(bot,r.text);
  if(im){const s=clean(r.text);if(!s)throw 0;H[cur].push({role:'assistant',svg:s,content:''});img(bot,s)}
  else H[cur].push({role:'assistant',content:r.text})}
 catch(err){bot.textContent=err&&err.code==='rate_limited'?'⏳ ډېر چټک لیږل شوي، لږ وروسته هڅه وکړئ.'+(err.msg?'\\n('+String(err.msg).slice(0,200)+')':''):'⚠ ځواب ترلاسه نشو. بیا هڅه وکړئ.'+(err&&err.msg?'\\n('+String(err.msg).slice(0,160)+')':(err instanceof Error?'\\n(connection error)':''))}
 busy=false;$('send').disabled=false;save();log.scrollTop=log.scrollHeight};
$('in').addEventListener('input',e=>{e.target.style.height='auto';e.target.style.height=e.target.scrollHeight+'px'});
$('in').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&innerWidth>760){e.preventDefault();$('f').requestSubmit()}});
$('clear').onclick=()=>{if(ctl)ctl.abort();H[cur]=[];save();draw()};
$('theme').onclick=()=>{const r=document.documentElement,d=getComputedStyle(r).getPropertyValue('--bg').trim()==='#0d0c1a';r.dataset.theme=d?'light':'dark'};
$('burger').onclick=()=>{$('side').classList.add('open');$('scrim').classList.add('show')};
$('scrim').onclick=()=>{$('side').classList.remove('open');$('scrim').classList.remove('show')};
go(cur);
</script>
</body>
</html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/index.html")) {
      return new Response(HTML, {
        headers: { "Content-Type": "text/html; charset=utf-8" },
      });
    }

    if (url.pathname === "/api/chat" || url.pathname === "/.netlify/functions/chat") {
      if (request.method !== "POST") return json(405, { error: "method" });
      if (!env.GEMINI_API_KEY) return json(500, { error: "missing key" });

      let b;
      try {
        b = await request.json();
      } catch {
        return json(400, { error: "json" });
      }

      const mode = SYS[b.mode] ? b.mode : "chat";
      let msgs = (Array.isArray(b.messages) ? b.messages : [])
        .filter(
          (m) =>
            m &&
            (m.role === "user" || m.role === "assistant") &&
            typeof m.content === "string" &&
            m.content.trim()
        )
        .slice(-12)
        .map((m) => ({ role: m.role, content: m.content.slice(0, 4000) }));

      while (msgs.length && msgs[0].role !== "user") msgs.shift();
      if (!msgs.length) return json(400, { error: "empty" });

      let system = SYS[mode];
      if (mode === "tr") {
        system += "\nTarget language: " + String(b.lang || "English").slice(0, 30) + ".";
      }

      const BASE = "https://generativelanguage.googleapis.com/v1beta";
      const KEY = env.GEMINI_API_KEY;
      let found = [];
      try {
        const lr = await fetch(BASE + "/models?pageSize=200", {
          headers: { "x-goog-api-key": KEY },
        });
        const ld = await lr.json();
        found = (ld.models || [])
          .filter((m) => (m.supportedGenerationMethods || []).includes("generateContent"))
          .map((m) => m.name.replace("models/", ""))
          .filter(
            (n) =>
              /flash|lite|hydrogen/.test(n) &&
              !/image|tts|live|audio|embed|robotics|computer|exp/.test(n)
          )
          .sort((x, y) => y.localeCompare(x, undefined, { numeric: true }));
      } catch (e) {}

      const lite = found.filter((n) => /lite/.test(n));
      const rest = found.filter((n) => !/lite/.test(n));
      const models = [
        ...new Set(
          [
            env.GEMINI_MODEL,
            ...lite,
            ...rest,
            "gemini-3.5-flash-lite",
            "gemini-3.1-flash-lite",
          ].filter(Boolean)
        ),
      ].slice(0, 3);

      let last = "upstream",
        status = 502;
      for (const model of models) {
        try {
          const r = await fetch(BASE + "/models/" + model + ":generateContent", {
            method: "POST",
            headers: { "content-type": "application/json", "x-goog-api-key": KEY },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: system }] },
              contents: msgs.map((m) => ({
                role: m.role === "assistant" ? "model" : "user",
                parts: [{ text: m.content }],
              })),
              generationConfig: { maxOutputTokens: mode === "im" ? 8000 : 4000 },
            }),
          });
          const d = await r.json();
          if (!r.ok) {
            last = model + ": " + ((d.error && d.error.message) || "HTTP " + r.status);
            status = r.status === 429 ? 429 : 502;
            if (r.status === 401 || r.status === 403) break;
            continue;
          }
          const parts =
            (d.candidates &&
              d.candidates[0] &&
              d.candidates[0].content &&
              d.candidates[0].content.parts) ||
            [];
          const text = parts
            .filter((p) => p.text && !p.thought)
            .map((p) => p.text)
            .join("");
          if (text) return json(200, { text });
          last = model + ": empty";
        } catch (e) {
          last = model + ": " + String(e.message || e);
        }
      }
      return json(status, { error: last });
    }

    return new Response("Not Found", { status: 404 });
  },
}; 
