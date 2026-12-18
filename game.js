const C = CONFIG, $ = id => document.getElementById(id), root = $('app');
const PATHS = { check: "M20 6 9 17l-5-5", lock: "M5 11h14v10H5z M8 11V7a4 4 0 0 1 8 0v4", arrow: "M5 12h14M13 6l6 6-6 6", back: "M19 12H5M11 6l-6 6 6 6",
  mail: "M3 5h18v14H3z M3 7l9 6 9-6", user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21a8 8 0 0 1 16 0",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  alert: "M12 3 2 21h20L12 3z M12 10v5 M12 18v.01", shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z",
  book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z", globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 2", out: "M9 21H5V3h4 M16 17l5-5-5-5 M21 12H9" };
const ic = n => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${PATHS[n]}"/></svg>`;
const mod = id => DATA.modules.find(m => m.id == id), P = DATA.modules.filter(m => !m.soon);
const bg = u => `background-image:${u ? `url('${u}'),` : ''}linear-gradient(120deg,#0b1f4d,#1d4ed8)`;
let S = load(), ord = [], shuf = [], okMail = '';
function load() { try { return JSON.parse(localStorage.getItem('dq2')) || {}; } catch (e) { return {}; } }
function save() { try { localStorage.setItem('dq2', JSON.stringify(S)); } catch (e) {} }
S.lv = S.lv || {}; S.ls = S.ls || {};
function log(d) { if (!C.SHEET_URL || !S.user) return; try { fetch(C.SHEET_URL, { method: 'POST', mode: 'no-cors', keepalive: true, body: JSON.stringify({ ...S.user, ...d }) }); } catch (e) {} }
function view(html, dark) { document.body.classList.toggle('dark', !!dark); root.innerHTML = html; window.scrollTo(0, 0); }
const bar = r => `<header class="bar"><div class="brand"><span class="mark">${ic('shield')}</span><b>${C.title}</b></div>${r || ''}</header>`;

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
  return `<button class="pc ${s}" ${s == 'lock' || s == 'soon' ? 'disabled' : ''} onclick="lesson('${m.id}',0)">
  <div class="pi" style="${bg(p.img)}"></div><span class="pk">พาร์ท ${m.id}</span>
  <div class="pb"><h3>${m.title}</h3><p>${p.desc || ''}</p><span class="go">${S.ls[m.id] && s != 'done' ? 'เรียนต่อ' : 'เริ่มเรียน'}${ic('arrow')}</span></div>${ov ? `<div class="ov">${ov}</div>` : ''}</button>`;
}

function home() {
  const u = S.user; let cur = -1, n = 0;
  const grp = P.map(m => ({ m, a: [['l', doneL(m)], ['s', doneS(m)]].map(([k, d]) => { const me = n++; if (!d && cur < 0) cur = me; return { k, d, me }; }) }));
  view(`${bar()}<div class="banner" style="${bg(C.homeBanner)}"><div class="bt"><h1>${C.heroTitle}</h1><p>${C.heroSub}</p></div></div>
  <div class="who"><span class="av">${ic('user')}</span><div><b>${u.fn} ${u.ln}</b><small>${u.email}</small></div><span class="role">${u.role}</span>
  <button class="btn ghost sm" onclick="out()">${ic('out')}<span>ออกจากระบบ</span></button></div>
  <main class="wrap"><section class="prog"><div class="lg"><span><i style="background:var(--red)"></i>บทเรียน</span><span><i style="background:var(--amb)"></i>สถานการณ์ตัวอย่าง</span></div>
  <div class="pg">${grp.map(g => `<div class="pgrp"><div class="sg">${g.a.map(s => `<i class="seg ${s.k} ${s.d ? 'on' : ''} ${s.me == cur ? 'cur' : ''}"></i>`).join('')}</div><small>พาร์ท ${g.m.id}</small></div>`).join('')}</div></section>
  ${cur < 0 ? `<h2>สรุป: จำไว้ 4 ข้อ</h2><div class="sum">${DATA.rules.map(r => `<div>${r}</div>`).join('')}</div>` : ''}
  <h2>พาร์ทการเรียนรู้</h2><div class="grid">${DATA.modules.map(card).join('')}</div></main>
  <footer class="ft"><div class="in"><h3>ติดต่อผู้พัฒนา</h3>${C.contacts.map(c => `<a href="${c.href}">${ic(c.icon)}<span>${c.label}: ${c.value}</span></a>`).join('')}</div></footer>`);
}

/* ---------- บทเรียน (โทนสว่าง) ---------- */
function lesson(mid, i) {
  const m = mod(mid), c = m.lesson[i];
  if (!c) { S.ls[mid] = 1; save(); log({ type: 'lesson_done', part: mid }); return level(m.levels[0], mid); }
  const nx = `lesson('${mid}',${i + 1})`, lab = `<span>${i + 1 == m.lesson.length ? 'เข้าสู่สถานการณ์จำลอง' : 'ต่อไป'}</span>${ic('arrow')}`;
  view(`${bar(`<button class="btn ghost sm" onclick="home()">${ic('back')}<span>หน้าหลัก</span></button>`)}<main class="wrap narrow">
  <div class="steps">${m.lesson.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div>
  <article class="card"><span class="kick">${ic('book')}พาร์ท ${m.id} · บทเรียน ${i + 1}/${m.lesson.length}</span><h2>${c.t}</h2><p>${c.b}</p><p class="ref">${c.ref || ''}</p>
  ${c.c ? `<div class="qz"><b>${c.c.q}</b>${c.c.o.map((t, k) => `<button class="opt" onclick="qa(this,${k},${c.c.a})">${t}</button>`).join('')}<p id="fb" class="fb"></p></div>
  <button id="nx" class="btn" hidden onclick="${nx}">${lab}</button>` : `<button class="btn" onclick="${nx}">${lab}</button>`}</article></main>`);
}
function qa(b, k, a) {
  document.querySelectorAll('.qz .opt').forEach((x, j) => { x.disabled = true; if (j == a) x.classList.add('ok'); else if (x === b) x.classList.add('no'); });
  $('fb').textContent = k == a ? 'ถูกต้อง' : 'ยังไม่ใช่ ดูข้อที่เป็นสีเขียว'; $('nx').hidden = false;
}

/* ---------- สถานการณ์ (โทนมืด) ---------- */
function level(id, mid) {
  const L = DATA.levels[id];
  view(`<div class="tape"><span>${ic('alert')}สถานการณ์จำลอง · SCAM SIMULATION</span></div><main class="wrap narrow"><small>${L.title}</small>
  ${L.caller ? `<div class="phone ringing"><div class="av2">${ic('user')}</div><b>${L.caller}</b><br><small>${L.kind}</small><br>
  <button class="btn ans" id="ans" onclick="answer('${id}','${mid}')">${ic('phone')}<span>รับสาย</span></button><div id="tx" hidden></div></div>` : `<p class="story">${L.story}</p>`}
  <div id="act" ${L.caller ? 'hidden' : ''}></div></main>`, true);
  if (!L.caller) start(id, mid);
}
function answer(id, mid) {
  const L = DATA.levels[id], t = $('tx');
  $('ans').hidden = true; document.querySelector('.phone').classList.remove('ringing'); t.hidden = false;
  t.innerHTML = L.lines.map(x => `<p>${x}</p>`).join('');
  if (L.audio) {
    const pr = new Audio(L.audio).play(), miss = () => t.insertAdjacentHTML('afterbegin', '<small>ยังไม่มีไฟล์เสียง แสดงเป็นข้อความแทน</small>');
    if (pr && pr.catch) pr.catch(miss); else miss();
  }
  $('act').hidden = false; start(id, mid);
}
function start(id, mid) {
  const L = DATA.levels[id];
  if (L.type == 'choice') $('act').innerHTML = `<h2>${L.prompt}</h2>` + L.opts.map((o, k) => `<button class="opt" onclick="pick('${id}','${mid}',${k})">${o.t}</button>`).join('');
  else { ord = []; shuf = L.items.map((_, i) => i).sort(() => Math.random() - .5); drawOrd(id, mid); }
}
const fin = (id, mid, sc) => { S.lv[id] = sc; save(); log({ type: 'level', part: mid, level: id, score: sc }); };
const nextBtn = (id, mid) => `<button class="btn" onclick="next('${mid}','${id}')"><span>ต่อไป</span>${ic('arrow')}</button>`;
function pick(id, mid, k) {
  const L = DATA.levels[id], o = L.opts[k]; fin(id, mid, o.good ? 1 : 0);
  $('act').innerHTML = `<p class="${o.good ? 'okt' : 'not'}">${ic(o.good ? 'check' : 'alert')}<span>${o.good ? 'ปลอดภัย' : 'เสี่ยง'}: ${o.fb}</span></p>
  <h3>ทำไมถึงเป็นแบบนี้</h3><p>${L.why}</p><h3>สัญญาณที่อาจพบ (ไม่ใช่หลักตัดสิน)</h3><ul>${L.signals.map(s => `<li>${s}</li>`).join('')}</ul>
  <p class="ref">${L.ref}</p>${nextBtn(id, mid)}`;
}
function add(i, id, mid) { ord.push(i); drawOrd(id, mid); }
function clr(id, mid) { ord = []; drawOrd(id, mid); }
function drawOrd(id, mid) {
  const L = DATA.levels[id];
  $('act').innerHTML = `<h2>${L.prompt}</h2><ol class="seq">${ord.map(i => `<li>${L.items[i]}</li>`).join('')}</ol>
  ${shuf.filter(i => !ord.includes(i)).map(i => `<button class="opt" onclick="add(${i},'${id}','${mid}')">${L.items[i]}</button>`).join('')}
  ${ord.length ? `<button class="btn ghost" onclick="clr('${id}','${mid}')">ล้างใหม่</button> ` : ''}
  ${ord.length == L.items.length ? `<button class="btn" onclick="checkOrd('${id}','${mid}')">ตรวจคำตอบ</button>` : ''}`;
}
function checkOrd(id, mid) {
  const L = DATA.levels[id], n = L.items.length, c = ord.filter((v, p) => v == p).length; fin(id, mid, c / n);
  $('act').innerHTML = `<p class="${c == n ? 'okt' : 'not'}">${ic(c == n ? 'check' : 'alert')}<span>ถูกตำแหน่ง ${c}/${n}</span></p>
  <h3>ลำดับที่แนะนำ</h3><ol class="seq">${L.items.map((t, i) => `<li>${t}<br><small>${L.reasons[i]}</small></li>`).join('')}</ol>
  ${L.draft ? '<p class="draft">ฉบับร่าง: ต้องตรวจลำดับกับเว็บทางการก่อนส่งงาน</p>' : ''}<p class="ref">${L.ref}</p>${nextBtn(id, mid)}`;
}
function next(mid, id) { const m = mod(mid), i = m.levels.indexOf(id) + 1; i < m.levels.length ? level(m.levels[i], mid) : home(); }

function boot() {
  const l = $('ld'); if (l) l.classList.add('out');
  setTimeout(() => S.user ? home() : gate(), l ? 350 : 0);
}
setTimeout(boot, 1500); // แสดงหน้าโหลดดิ้งอย่างน้อย 1.5 วินาที
