const C = CONFIG, $ = id => document.getElementById(id), root = $('app');
const PATHS = { check: "M20 6 9 17l-5-5", lock: "M5 11h14v10H5z M8 11V7a4 4 0 0 1 8 0v4", arrow: "M5 12h14M13 6l6 6-6 6", back: "M19 12H5M11 6l-6 6 6 6",
  mail: "M3 5h18v14H3z M3 7l9 6 9-6", user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21a8 8 0 0 1 16 0",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  alert: "M12 3 2 21h20L12 3z M12 10v5 M12 18v.01", shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z",
  book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z", globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 2", out: "M9 21H5V3h4 M16 17l5-5-5-5 M21 12H9",
  video: "M3 6h12v12H3z M15 10l6-3v10l-6-3", game: "M6 7h12a4 4 0 0 1 4 4v2a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4v-2a4 4 0 0 1 4-4z M7 12h4 M9 10v4 M16 11v.01 M18 13v.01",
  pulse: "M3 12h4l2-6 4 12 2-6h6" };
const ic = n => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${PATHS[n]}"/></svg>`;
const mod = id => DATA.modules.find(m => m.id == id), P = DATA.modules.filter(m => !m.soon);

/* ลิงก์ Google Drive: วางลิงก์แชร์ปกติได้เลย ระบบแปลงให้อัตโนมัติ */
const did = u => (String(u || '').match(/(?:\/d\/|[?&]id=)([\w-]{20,})/) || [])[1];
const gd = u => /drive\.google/.test(u || '') && did(u);
const img = u => gd(u) ? `https://drive.google.com/thumbnail?id=${did(u)}&sz=w2000` : (u || '');
const media = u => gd(u) ? `https://drive.google.com/uc?export=download&id=${did(u)}` : u;
const bg = u => `background-image:${u ? `url('${img(u)}'),` : ''}linear-gradient(120deg,#0b1f4d,#1d4ed8)`;
function vid(u) {
  if (!u) return `<div class="vph">${ic('video')}<small>ยังไม่มีคลิป</small></div>`;
  const y = u.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
  if (y) return `<iframe src="https://www.youtube-nocookie.com/embed/${y[1]}?rel=0" allow="encrypted-media;fullscreen" allowfullscreen></iframe>`;
  if (gd(u)) return `<iframe src="https://drive.google.com/file/d/${did(u)}/preview" allow="autoplay;fullscreen" allowfullscreen></iframe>`;
  return `<video src="${u}" controls playsinline preload="metadata"></video>`;
}
const dur = d => { const [m, s] = String(d || '').split(/[.:]/); return (+m || 0) * 60 + (+s || 0); };
const fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

let S = load(), tm = null, tmo = null, au = null, mg = null, br = {}, sel = new Set(), ord = [], shuf = [], okMail = '';
function load() { try { return JSON.parse(localStorage.getItem('dq2')) || {}; } catch (e) { return {}; } }
function save() { try { localStorage.setItem('dq2', JSON.stringify(S)); } catch (e) {} }
S.lv = S.lv || {}; S.ls = S.ls || {};
function log(d) { if (!C.SHEET_URL || !S.user) return; try { fetch(C.SHEET_URL, { method: 'POST', mode: 'no-cors', keepalive: true, body: JSON.stringify({ ...S.user, ...d }) }); } catch (e) {} }
function stopT() { clearInterval(tm); clearTimeout(tmo); tm = tmo = null; document.body.classList.remove('alarm'); }
function view(html, mode) {
  stopT(); if (au) au.pause();
  document.querySelectorAll('.mdl').forEach(x => x.remove());
  document.body.className = mode || ''; root.innerHTML = html; window.scrollTo(0, 0);
}
const bar = r => `<header class="bar"><div class="brand"><span class="mark">${ic('shield')}</span><b>${C.title}</b></div>${r || ''}</header>`;
const homeBtn = `<button class="btn ghost sm" onclick="home()">${ic('back')}<span>หน้าหลัก</span></button>`;

/* ---------- เข้าสู่ระบบ ---------- */
function gate() {
  view(`${bar()}<div class="banner" style="${bg(C.banner)}"></div>
  <form class="card gate" onsubmit="return false"><h1>เข้าสู่ระบบการเรียนรู้</h1><p class="mu">กรอกข้อมูลเบื้องต้นก่อนเริ่มใช้งาน</p>
  <div class="two"><div class="fld"><label for="fn">ชื่อ</label><input id="fn" autocomplete="given-name" oninput="chkForm()"></div>
  <div class="fld"><label for="ln">นามสกุล</label><input id="ln" autocomplete="family-name" oninput="chkForm()"></div></div>
  <div class="fld"><label for="rl">สถานะผู้ใช้งาน</label><select id="rl" onchange="chkForm()"><option value="">เลือกสถานะ</option>${C.roles.map(r => `<option>${r}</option>`).join('')}</select></div>
  <div class="fld"><label for="em">อีเมล</label><div class="row"><input id="em" type="email" autocomplete="email" oninput="mailReset()"><button type="button" class="btn ghost" id="vb" onclick="verify()">ตรวจสอบ</button></div><p id="ms" class="ms"></p></div>
  <label class="cons"><input type="checkbox" id="cs" onchange="chkForm()"><span>${C.consent}</span></label>
  <button class="btn" id="go" disabled onclick="enter()"><span>เข้าใช้งาน</span>${ic('arrow')}</button></form>`);
}
function setMs(t, k) { const m = $('ms'); m.className = 'ms ' + (k || ''); m.innerHTML = t; }
function mailReset() { okMail = ''; setMs(''); chkForm(); }
function chkForm() {
  $('go').disabled = !($('fn').value.trim() && $('ln').value.trim() && $('rl').value && okMail && okMail == $('em').value.trim().toLowerCase() && $('cs').checked);
}
async function verify() {
  const e = $('em').value.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)) return setMs(ic('alert') + 'รูปแบบอีเมลไม่ถูกต้อง', 'bad');
  setMs('กำลังตรวจสอบ...'); $('vb').disabled = true;
  try {
    const j = await (await fetch('https://dns.google/resolve?name=' + e.split('@')[1] + '&type=MX')).json();
    if (j.Answer && j.Answer.length) { okMail = e; setMs(ic('check') + 'ตรวจพบโดเมนอีเมลนี้ใช้งานได้', 'good'); }
    else setMs(ic('alert') + 'ไม่พบโดเมนอีเมลนี้ ตรวจตัวสะกดอีกครั้ง', 'bad');
  } catch (x) { setMs(ic('alert') + 'ตรวจสอบไม่ได้ในขณะนี้ ลองใหม่อีกครั้ง', 'bad'); }
  $('vb').disabled = false; chkForm();
}
function enter() {
  S.user = { fn: $('fn').value.trim(), ln: $('ln').value.trim(), role: $('rl').value, email: okMail };
  save(); log({ type: 'register' }); home();
}
function out() { if (confirm('ออกจากระบบและล้างความคืบหน้าในเครื่องนี้?')) { try { localStorage.removeItem('dq2'); } catch (e) {} S = { lv: {}, ls: {} }; gate(); } }

/* ---------- หน้าโฮม ---------- */
const doneL = m => !!S.ls[m.id], doneS = m => m.levels.every(l => l in S.lv), done = m => doneL(m) && doneS(m);
const stt = m => done(m) ? 'done' : P.slice(0, P.indexOf(m)).every(done) ? 'open' : 'lock';
function card(m) {
  const s = m.soon ? 'soon' : stt(m), p = C.parts[m.id] || {}, prev = P[P.indexOf(m) - 1];
  const ov = { lock: `${ic('lock')}<b>เล่นพาร์ท ${prev ? prev.id : ''} ก่อน</b>`, done: `${ic('check')}<b>สำเร็จ</b><small>กดเพื่อเล่นซ้ำ</small>`, soon: `${ic('clock')}<b>เร็ว ๆ นี้</b>` }[s];
  return `<button class="pc ${s}" ${s == 'lock' || s == 'soon' ? 'disabled' : ''} onclick="intro('${m.id}')">
  <div class="pi" style="${bg(p.img)}"></div><span class="pk">พาร์ท ${m.id}</span>
  <div class="pb"><h3>${m.title}</h3><p>${p.desc || ''}</p><span class="go">${S.ls[m.id] && s != 'done' ? 'เล่นต่อ' : 'เริ่ม'}${ic('arrow')}</span></div>${ov ? `<div class="ov">${ov}</div>` : ''}</button>`;
}
function home() {
  const u = S.user; let cur = -1, n = 0;
  const grp = P.map(m => ({ m, a: [['l', doneL(m)], ['s', doneS(m)]].map(([k, d]) => { const me = n++; if (!d && cur < 0) cur = me; return { k, d, me }; }) }));
  view(`${bar()}<div class="banner" style="${bg(C.homeBanner)}"></div>
  <div class="who"><span class="av">${ic('user')}</span><div><b>${u.fn} ${u.ln}</b><small>${u.email}</small></div><span class="role">${u.role}</span>
  <button class="btn ghost sm" onclick="out()">${ic('out')}<span>ออกจากระบบ</span></button></div>
  <main class="wrap"><section class="prog"><div class="lg"><span><i style="background:var(--red)"></i>บทเรียน</span><span><i style="background:var(--amb)"></i>สถานการณ์ตัวอย่าง</span></div>
  <div class="pg">${grp.map(g => `<div class="pgrp"><div class="sg">${g.a.map(s => `<i class="seg ${s.k} ${s.d ? 'on' : ''} ${s.me == cur ? 'cur' : ''}"></i>`).join('')}</div><small>พาร์ท ${g.m.id}</small></div>`).join('')}</div></section>
  <div class="grid">${DATA.modules.map(card).join('')}</div></main>
  <footer class="ft"><div class="in"><h3>ติดต่อผู้พัฒนา</h3>${C.contacts.map(c => `<a href="${c.href}">${ic(c.icon)}<span>${c.label}: ${c.value}</span></a>`).join('')}
  <a href="#" onclick="rep();return false">${ic('book')}<span>รายงานการจัดทำ</span></a></div></footer>`);
}

/* ---------- ก่อนเข้าพาร์ท / คลิปบทเรียน / ก่อนเข้าเกม ---------- */
function intro(mid) {
  const m = mod(mid), V = LESSONS[mid] || {};
  view(`<main class="intro"><button class="btn ghost sm bk" onclick="home()" aria-label="กลับ">${ic('back')}</button>
  <div class="ic-card"><span class="pl">${m.id}</span><h2>${m.title}</h2>
  <ul class="has"><li>${ic('video')}<span>คลิปวิดีโอ</span><small>${fmt(dur(V.duration) || 10)}</small></li><li>${ic('game')}<span>เกมการเรียนรู้</span><small>${m.levels.length} ด่าน</small></li></ul>
  <button class="btn" onclick="lesson('${mid}')"><span>พร้อมแล้ว</span>${ic('arrow')}</button></div></main>`, 'intro');
}
function lesson(mid) {
  const V = LESSONS[mid] || {}, tot = dur(V.duration) || 10; let left = tot;
  view(`${bar(`<button class="btn ghost sm" onclick="home()" aria-label="หน้าหลัก">${ic('back')}</button>`)}<main class="wrap narrow"><div class="vwrap">${vid(V.video)}</div>
  <div class="cd"><div class="cdb"><i id="cdf"></i></div><b id="ct">${fmt(tot)}</b></div>
  <button id="nx" class="btn" disabled onclick="lessonDone('${mid}')"><span>ไปเล่นเกม</span>${ic('arrow')}</button></main>`);
  tm = setInterval(() => {
    if (!$('ct')) return stopT();
    left--; $('ct').textContent = fmt(Math.max(left, 0)); $('cdf').style.width = (100 * (tot - left) / tot) + '%';
    if (left <= 0) { stopT(); $('nx').disabled = false; }
  }, 1000);
}
function lessonDone(mid) { S.ls[mid] = 1; save(); log({ type: 'lesson_done', part: mid }); interlude(mid); }
function interlude(mid) {
  const m = mod(mid);
  view(`<main class="intro dk"><div class="ic-card"><span class="pl">${ic('alert')}</span><h2>เกมการเรียนรู้</h2><p class="mu">${m.levels.length} ด่าน</p>
  <button class="btn" onclick="begin('${mid}')"><span>เริ่มเล่น</span>${ic('arrow')}</button></div></main>`, 'dark');
}
function begin(mid) { const m = mod(mid); level(m.levels.find(l => !(l in S.lv)) || m.levels[0], mid); }

/* ---------- ด่านเกม (โทนมืด) ---------- */
function level(id, mid) {
  const L = DATA.levels[id], call = L.caller && !L.chat;
  view(`<div class="tape"><span>${ic('alert')}SCAM SIMULATION</span></div><main class="wrap narrow"><small>${L.title}</small>
  ${L.caller ? `<div class="phone ${call ? 'ringing' : ''}"><div class="av2">${ic(call ? 'user' : 'mail')}</div><b>${L.caller}</b><br><small>${L.kind || ''}</small>
    ${call ? `<br><button class="btn ans" id="ans" onclick="answer('${id}','${mid}')">${ic('phone')}<span>รับสาย</span></button>` : ''}<div id="tx" ${call ? 'hidden' : ''}></div></div>` : `<p class="story">${L.story}</p>`}
  <div id="act" ${call ? 'hidden' : ''}></div></main>`, 'dark');
  if (!call) go(id, mid);
}
function answer(id, mid) { $('ans').hidden = true; document.querySelector('.phone').classList.remove('ringing'); $('tx').hidden = false; $('act').hidden = false; go(id, mid); }
function go(id, mid) { ({ choice: sChoice, branch: sBranch, spot: sSpot, ordering: sOrd })[DATA.levels[id].type](id, mid); }
function play(u) { if (au) au.pause(); au = null; if (!u) return; au = new Audio(media(u)); const p = au.play(); if (p && p.catch) p.catch(() => {}); }
const fin = (id, mid, sc) => { S.lv[id] = sc; save(); log({ type: 'level', part: mid, level: id, score: sc }); };

function urgent(sec, end) {
  stopT(); const e = $('urg'); let l = sec; e.hidden = false;
  e.innerHTML = `<span class="hb">${ic('pulse')}</span><div class="ub"><i style="animation-duration:${sec}s"></i></div><b id="un">${sec}</b>`;
  const hot = () => { if (l <= 5) { e.classList.add('hot'); document.body.classList.add('alarm'); } }; hot();
  tm = setInterval(() => { l--; const n = $('un'); if (n) n.textContent = Math.max(l, 0); hot(); }, 1000);
  tmo = setTimeout(() => { stopT(); end(); }, sec * 1000);
}
function modal(o, go) {
  mg = go; const t = o.s >= 1 ? ['check', 'ถูกต้อง', 'ok'] : o.s > 0 ? ['alert', 'ใกล้เคียง', 'mid'] : ['alert', 'ยังไม่ปลอดภัย', 'no'];
  const d = document.createElement('div'); d.className = 'mdl';
  d.innerHTML = `<div class="mc ${t[2]}"><span class="mi">${ic(t[0])}</span><h2>${t[1]}</h2><p>${o.fb}</p>
  ${o.sig ? `<h3>${o.h || 'ข้อสังเกต'}</h3><ul>${o.sig.map(s => `<li>${s}</li>`).join('')}</ul>` : ''}${o.draft ? '<p class="draft">ฉบับร่าง: ต้องตรวจลำดับกับเว็บทางการก่อนส่งงาน</p>' : ''}
  <button class="btn" onclick="mgo()"><span>ข้อถัดไป</span>${ic('arrow')}</button></div>`;
  document.body.appendChild(d);
}
function mgo() { const d = document.querySelector('.mdl'); if (d) d.remove(); const f = mg; mg = null; if (f) f(); }
function next(mid, id) { const m = mod(mid), i = m.levels.indexOf(id) + 1; if (i < m.levels.length) return level(m.levels[i], mid); P.every(done) ? finish() : home(); }

/* แบบเลือกคำตอบ */
function sChoice(id, mid) {
  const L = DATA.levels[id];
  if (L.lines && $('tx')) $('tx').innerHTML = L.lines.map(x => `<p>${x}</p>`).join('');
  play(L.audio);
  $('act').innerHTML = `<div id="urg" class="urg" hidden></div>` + L.opts.map((o, k) => `<button class="opt" onclick="cpick('${id}','${mid}',${k})">${o.t}</button>`).join('');
  if (L.timer) urgent(L.timer, () => cpick(id, mid, -1));
}
function cpick(id, mid, k) {
  stopT(); const L = DATA.levels[id], o = k < 0 ? { s: 0, fb: LATE } : L.opts[k];
  fin(id, mid, o.s); modal({ s: o.s, fb: o.fb, sig: L.signals }, () => next(mid, id));
}

/* แบบฉากต่อเนื่อง ตัวเลือกต่างกัน คำตอบกลับต่างกัน */
function sBranch(id, mid) { br = { i: 0, sc: 0 }; scene(id, mid); }
function scene(id, mid) {
  const L = DATA.levels[id], s = L.scenes[br.i];
  $('tx').innerHTML = s.say.map(x => `<p>${x}</p>`).join(''); play(`${L.audioBase}_${br.i + 1}.mp3`);
  $('act').innerHTML = `<div id="urg" class="urg" hidden></div><small>${br.i + 1}/${L.scenes.length}</small>` + s.opts.map((o, k) => `<button class="opt" onclick="bpick('${id}','${mid}',${k})">${o.t}</button>`).join('');
  if (s.timer) urgent(s.timer, () => bpick(id, mid, -1));
}
function bpick(id, mid, k) {
  stopT(); const L = DATA.levels[id], s = L.scenes[br.i], o = k < 0 ? { s: 0, fb: LATE, reply: [] } : s.opts[k];
  br.sc += o.s; $('act').innerHTML = '';
  if (k >= 0) { $('tx').insertAdjacentHTML('beforeend', `<p class="me">${o.t}</p>` + o.reply.map(x => `<p>${x}</p>`).join('')); play(`${L.audioBase}_${br.i + 1}${'abc'[k]}.mp3`); }
  setTimeout(() => modal({ s: o.s, fb: o.fb, sig: s.signals }, () => {
    if (br.i + 1 < L.scenes.length) { br.i++; scene(id, mid); } else { fin(id, mid, br.sc / L.scenes.length); next(mid, id); }
  }), k < 0 ? 100 : 1700);
}

/* แบบแตะจุดน่าสงสัย */
function sSpot(id, mid) { sel = new Set(); drawSpot(id, mid); }
function drawSpot(id, mid) {
  const L = DATA.levels[id];
  $('act').innerHTML = `<div class="adbox">${L.items.map((x, i) => `<button class="sp ${sel.has(i) ? 'on' : ''}" onclick="tog(${i},'${id}','${mid}')">${x.t}</button>`).join('')}</div>
  <button class="btn" ${sel.size ? '' : 'disabled'} onclick="chkSpot('${id}','${mid}')">ตรวจคำตอบ</button>`;
}
function tog(i, id, mid) { sel.has(i) ? sel.delete(i) : sel.add(i); drawSpot(id, mid); }
function chkSpot(id, mid) {
  const L = DATA.levels[id], bad = L.items.filter(x => x.bad).length, hit = [...sel].filter(i => L.items[i].bad).length, fp = sel.size - hit;
  const sc = Math.max(0, (hit - fp) / bad); fin(id, mid, sc);
  modal({ s: sc, fb: `พบ ${hit}/${bad} จุดที่น่าสงสัย${fp ? ` และเลือกผิด ${fp} จุด` : ''}`, sig: L.items.map(x => `${x.t}: ${x.r}`) }, () => next(mid, id));
}

/* แบบเรียงลำดับ */
function sOrd(id, mid) { ord = []; shuf = DATA.levels[id].items.map((_, i) => i).sort(() => Math.random() - .5); drawOrd(id, mid); }
function add(i, id, mid) { ord.push(i); drawOrd(id, mid); }
function clr(id, mid) { ord = []; drawOrd(id, mid); }
function drawOrd(id, mid) {
  const L = DATA.levels[id];
  $('act').innerHTML = `<ol class="seq">${ord.map(i => `<li>${L.items[i]}</li>`).join('')}</ol>
  ${shuf.filter(i => !ord.includes(i)).map(i => `<button class="opt" onclick="add(${i},'${id}','${mid}')">${L.items[i]}</button>`).join('')}
  ${ord.length ? `<button class="btn ghost" onclick="clr('${id}','${mid}')">ล้างใหม่</button> ` : ''}
  ${ord.length == L.items.length ? `<button class="btn" onclick="checkOrd('${id}','${mid}')">ตรวจคำตอบ</button>` : ''}`;
}
function checkOrd(id, mid) {
  const L = DATA.levels[id], n = L.items.length, c = ord.filter((v, p) => v == p).length; fin(id, mid, c / n);
  modal({ s: c / n, fb: `ถูกตำแหน่ง ${c}/${n}`, h: 'ลำดับที่แนะนำ', draft: L.draft, sig: L.items.map((t, i) => `${i + 1}. ${t} (${L.reasons[i]})`) }, () => next(mid, id));
}

/* ---------- สรุปและรายงานการจัดทำ ---------- */
const tbl = (h, rows) => `<div class="tbl"><table><thead><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const reportHtml = () => `<article class="card"><h2>รายงานการจัดทำ</h2><p class="mu">${REPORT.team}</p>
  <h3>เครื่องมือที่ใช้พัฒนา</h3>${tbl(['เครื่องมือ', 'ใช้ทำอะไร'], REPORT.tools)}
  <h3>การใช้ AI (AI Disclosure)</h3>${tbl(['เครื่องมือ', 'ใช้ช่วยขั้นตอนใด', 'ผู้ตรวจสอบ'], REPORT.ai)}
  <h3>แหล่งอ้างอิง</h3><ol class="seq">${REPORT.refs.map(r => `<li>${r}</li>`).join('')}</ol></article>`;
function rep() { view(`${bar(homeBtn)}<main class="wrap narrow">${reportHtml()}</main>`); }
function finish() {
  const v = Object.values(S.lv), t = v.reduce((a, b) => a + b, 0);
  view(`${bar(homeBtn)}<main class="wrap narrow"><article class="card"><span class="kick">${ic('check')}ครบทุกพาร์ทแล้ว</span><h2>จำไว้ 4 ข้อ</h2>
  <div class="sum">${DATA.rules.map(r => `<div>${r}</div>`).join('')}</div><p>คะแนนเกม ${t.toFixed(1)}/${v.length}</p></article><br>${reportHtml()}</main>`);
}

function boot() {
  const l = $('ld'); if (l) l.classList.add('out');
  setTimeout(() => S.user ? home() : gate(), l ? 350 : 0);
}
setTimeout(boot, 1500);
