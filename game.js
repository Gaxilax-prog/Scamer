const root = document.getElementById('app');
const $ = id => document.getElementById(id);
const mod = id => DATA.modules.find(m => m.id == id);
let S = load(), ord = [], shuf = [];

function load() { try { return JSON.parse(localStorage.getItem('dq')) || {}; } catch (e) { return {}; } }
function save() { try { localStorage.setItem('dq', JSON.stringify(S)); } catch (e) {} }
function show(html) { root.innerHTML = html; window.scrollTo(0, 0); }
S.lv = S.lv || {};

function home() {
  const going = S.pre != null;
  show(`<section class="card"><h1>หยุด ตรวจ ถาม</h1>
  <p>เรียนรู้วิธีรับมือมิจฉาชีพยุค AI ด้วยบทเรียนสั้น ๆ แล้วลองเล่นสถานการณ์จริง ใช้เวลาประมาณ 10 นาที</p>
  <p class="muted">ไม่เก็บชื่อ อีเมล หรือรหัสนิสิต ความคืบหน้าเก็บในเครื่องของคุณเท่านั้น</p>
  <button class="btn" onclick="${going ? 'map()' : 'pretest(0,0)'}">${going ? 'เล่นต่อ' : 'เริ่มเรียน'}</button>
  ${going ? '<button class="btn ghost" onclick="reset()">เริ่มใหม่</button>' : ''}</section>`);
}

function pretest(i, sc) {
  const q = DATA.pretest[i];
  if (!q) { S.pre = sc; save(); return map(); }
  show(`<section class="card"><small>ก่อนเริ่ม ${i + 1}/${DATA.pretest.length}</small><h2>${q.q}</h2>
  ${q.o.map((t, k) => `<button class="opt" onclick="pretest(${i + 1},${sc + (k == q.a ? 1 : 0)})">${t}</button>`).join('')}</section>`);
}

const modDone = m => m.levels.length && m.levels.every(l => l in S.lv);
const allDone = () => DATA.modules.filter(m => !m.soon).every(modDone);

function map() {
  show(`<section class="card"><h2>เลือกบทเรียน</h2>
  <p class="muted">คะแนนก่อนเรียน ${S.pre}/${DATA.pretest.length}</p>
  ${DATA.modules.map(m => m.soon
    ? `<button class="mod" disabled><b>${m.id}. ${m.title}</b><small>เร็ว ๆ นี้</small></button>`
    : `<button class="mod" onclick="lesson('${m.id}',0)"><b>${m.id}. ${m.title}</b><small>${modDone(m) ? '✅ เล่นแล้ว' : 'เริ่ม'}</small></button>`).join('')}
  ${allDone() ? '<button class="btn" onclick="finish()">ดูสรุป</button>' : ''}</section>`);
}

function lesson(mid, i) {
  const m = mod(mid), c = m.lesson[i];
  if (!c) return level(m.levels[0], mid);
  show(`<section class="card"><small>${m.title} · บทเรียน ${i + 1}/${m.lesson.length}</small>
  <h2>${c.t}</h2><p>${c.b}</p><p class="ref">${c.ref || ''}</p>
  ${c.c ? `<div class="chk"><b>${c.c.q}</b>
    ${c.c.o.map((t, k) => `<button class="opt" onclick="chk(this,${k},${c.c.a})">${t}</button>`).join('')}
    <p id="fb"></p></div>
    <button id="nx" class="btn" hidden onclick="lesson('${mid}',${i + 1})">ต่อไป</button>`
  : `<button class="btn" onclick="lesson('${mid}',${i + 1})">ต่อไป</button>`}</section>`);
}

function chk(b, k, a) {
  document.querySelectorAll('.chk .opt').forEach((x, j) => {
    x.disabled = true;
    if (j == a) x.classList.add('ok'); else if (x === b) x.classList.add('no');
  });
  $('fb').textContent = k == a ? '✅ ถูกต้อง' : '❌ ยังไม่ใช่ ดูข้อที่เป็นสีเขียว';
  $('nx').hidden = false;
}

function level(id, mid) {
  const L = DATA.levels[id];
  show(`<section class="card"><small>${L.title}</small>
  ${L.caller
    ? `<div class="phone"><div class="av">${L.avatar}</div><b>${L.caller}</b><small>${L.kind}</small>
       <button class="btn" id="ans" onclick="answer('${id}','${mid}')">📞 รับสาย</button><div id="tx" hidden></div></div>`
    : `<p class="story">${L.story}</p>`}
  <div id="act" ${L.caller ? 'hidden' : ''}></div></section>`);
  if (!L.caller) start(id, mid);
}

function answer(id, mid) {
  const L = DATA.levels[id], t = $('tx');
  $('ans').hidden = true; t.hidden = false;
  t.innerHTML = L.lines.map(x => `<p>${x}</p>`).join('');
  if (L.audio) {
    const a = new Audio(L.audio);
    a.play().catch(() => t.insertAdjacentHTML('afterbegin', '<p class="muted">(ยังไม่มีเสียง ใช้ข้อความแทน)</p>'));
  }
  $('act').hidden = false; start(id, mid);
}

function start(id, mid) {
  const L = DATA.levels[id];
  if (L.type == 'choice') {
    $('act').innerHTML = `<h2>${L.prompt}</h2>` +
      L.opts.map((o, k) => `<button class="opt" onclick="pick('${id}','${mid}',${k})">${o.t}</button>`).join('');
  } else {
    ord = []; shuf = L.items.map((_, i) => i).sort(() => Math.random() - .5);
    drawOrd(id, mid);
  }
}

function pick(id, mid, k) {
  const L = DATA.levels[id], o = L.opts[k];
  S.lv[id] = o.good ? 1 : 0; save();
  $('act').innerHTML = `<p class="${o.good ? 'okt' : 'not'}">${o.good ? '✅ ปลอดภัย' : '⚠️ เสี่ยง'}: ${o.fb}</p>
  <h3>ทำไมถึงเป็นแบบนี้</h3><p>${L.why}</p>
  <h3>สัญญาณที่อาจพบ (ไม่ใช่หลักตัดสิน)</h3><ul>${L.signals.map(s => `<li>${s}</li>`).join('')}</ul>
  <p class="ref">${L.ref}</p><button class="btn" onclick="next('${mid}','${id}')">ต่อไป</button>`;
}

function add(i, id, mid) { ord.push(i); drawOrd(id, mid); }
function clr(id, mid) { ord = []; drawOrd(id, mid); }

function drawOrd(id, mid) {
  const L = DATA.levels[id];
  $('act').innerHTML = `<h2>${L.prompt}</h2>
  <ol class="seq">${ord.map(i => `<li>${L.items[i]}</li>`).join('')}</ol>
  ${shuf.filter(i => !ord.includes(i)).map(i => `<button class="opt" onclick="add(${i},'${id}','${mid}')">${L.items[i]}</button>`).join('')}
  ${ord.length ? `<button class="btn ghost" onclick="clr('${id}','${mid}')">ล้างใหม่</button>` : ''}
  ${ord.length == L.items.length ? `<button class="btn" onclick="checkOrd('${id}','${mid}')">ตรวจคำตอบ</button>` : ''}`;
}

function checkOrd(id, mid) {
  const L = DATA.levels[id], n = L.items.length, c = ord.filter((v, p) => v == p).length;
  S.lv[id] = c / n; save();
  $('act').innerHTML = `<p class="${c == n ? 'okt' : 'not'}">ถูกตำแหน่ง ${c}/${n}</p>
  <h3>ลำดับที่แนะนำ</h3><ol class="seq">${L.items.map((t, i) => `<li>${t}<br><small>${L.reasons[i]}</small></li>`).join('')}</ol>
  ${L.draft ? '<p class="draft">⚠️ ฉบับร่าง: ต้องตรวจลำดับกับเว็บทางการก่อนส่งงาน</p>' : ''}
  <p class="ref">${L.ref}</p><button class="btn" onclick="next('${mid}','${id}')">ต่อไป</button>`;
}

function next(mid, id) {
  const m = mod(mid), i = m.levels.indexOf(id) + 1;
  i < m.levels.length ? level(m.levels[i], mid) : map();
}

function finish() {
  const v = Object.values(S.lv), t = v.reduce((a, b) => a + b, 0);
  show(`<section class="card"><h2>จำไว้ 4 ข้อ</h2>
  <div class="rules">${DATA.rules.map(r => `<div>${r}</div>`).join('')}</div>
  <p>ผลเกม ${t.toFixed(1)}/${v.length} ด่าน</p>
  <p class="muted">ต้นแบบนี้ยังไม่มีแบบทดสอบหลังเรียน</p>
  <button class="btn ghost" onclick="map()">กลับไปเลือกบทเรียน</button></section>`);
}

function reset() { try { localStorage.removeItem('dq'); } catch (e) {} S = { lv: {} }; home(); }

home();
