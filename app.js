{
const T = window.TRIP, P = window.PLACES, IM = window.IMAGES, D = window.DAYS, S = window.STAYS, C = window.CHARGERS;
const $ = (s, r = document) => r.querySelector(s);
const view = $('#view');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const enc = encodeURIComponent;

// ---------- lưu trữ ----------
const store = {
  get(k, d) { try { const v = localStorage.getItem('hg.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('hg.' + k, JSON.stringify(v)); } catch {} }
};
let done = store.get('done', {});
let packed = store.get('packed', {});
let expenses = store.get('expenses', []);
let battery = store.get('battery', []);

// ---------- icon ----------
const IC = {
  home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
  list:'<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/>',
  map:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
  bed:'<path d="M3 18V8M3 14h18v4M21 14v-3a3 3 0 00-3-3h-7v6"/><circle cx="7" cy="11" r="2"/>',
  tool:'<path d="M14.7 6.3a4 4 0 00-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 005.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  nav:'<path d="M3 11l18-8-8 18-2-8-8-2z"/>',
  bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"/>',
  chat:'<path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/>',
  check:'<path d="M5 12l5 5L20 7"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7a3 3 0 016 0"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon:'<path d="M21 13A9 9 0 1111 3a7 7 0 0010 10z"/>',
  auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18" /><path d="M12 3a9 9 0 010 18z" fill="currentColor"/>',
  car:'<path d="M5 17h14v-5l-2-5H7l-2 5z"/><circle cx="8" cy="17" r="2"/><circle cx="16" cy="17" r="2"/>',
  share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
  sos:'<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9L2 18a2 2 0 001.7 3h16.6a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z"/>',
  cam:'<path d="M4 7h4l2-3h4l2 3h4v13H4z"/><circle cx="12" cy="13" r="4"/>',
  link:'<path d="M10 14a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1"/><path d="M14 10a5 5 0 00-7 0l-3 3a5 5 0 007 7l1-1"/>'
};
const ic = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;

// ---------- ảnh: tệp cục bộ -> Wikimedia -> hình vẽ ----------
const PH = '<div class="ph"><svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice"><path d="M0 200L60 90l40 50 70-110 60 90 40-40 70 80 60-50v130z" fill="#1d2c19" opacity=".7"/><path d="M0 200l90-60 60 30 80-70 70 60 100-40v80z" fill="#14200f"/><circle cx="320" cy="50" r="18" fill="#f2c14e" opacity=".9"/></svg></div>';
const img = (key, cls = '') => {
  const m = IM[key];
  if (!m) return PH;
  return `<img class="${cls}" src="img/${key}.jpg" alt="" loading="lazy" decoding="async" data-r="${esc(m.u)}" onerror="window.__imgErr(this)">`;
};
window.__imgErr = el => {
  if (el.dataset.r && !el.dataset.tried && navigator.onLine) { el.dataset.tried = 1; el.src = el.dataset.r; return; }
  el.outerHTML = PH;
};
const credit = key => { const m = IM[key]; return m ? `<a class="credit" href="https://commons.wikimedia.org/wiki/File:${enc(m.f.replace(/ /g, '_'))}" target="_blank" rel="noopener">Ảnh: ${esc(m.a)} · ${esc(m.l)}</a>` : ''; };

// ---------- liên kết bản đồ ----------
const gSearch = q => `https://www.google.com/maps/search/?api=1&query=${enc(q)}`;
const gDir = (dest) => `https://www.google.com/maps/dir/?api=1&destination=${enc(dest)}&travelmode=driving`;
const navFor = p => gDir(p.q || p.n);
const dayRoute = day => {
  const pts = []; for (const s of day.stops) { const q = P[s.p].q; if (pts[pts.length - 1] !== q) pts.push(q); }
  const o = pts[0], d = pts[pts.length - 1], w = pts.slice(1, -1).slice(0, 8);
  return `https://www.google.com/maps/dir/?api=1&origin=${enc(o)}&destination=${enc(d)}${w.length ? '&waypoints=' + enc(w.join('|')) : ''}&travelmode=driving`;
};
const telHref = p => 'tel:' + p.replace(/\s/g, '');

// ---------- tiện ích ----------
const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 2600); };
const copy = async text => { try { await navigator.clipboard.writeText(text); toast('Đã sao chép'); } catch { toast('Không sao chép được, hãy chép tay: ' + text); } };
const money = n => Math.round(n).toLocaleString('vi-VN') + ' ₫';
const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const todayIdx = () => D.findIndex(d => d.date === todayStr());
const allStops = () => D.flatMap((d, i) => d.stops.map(s => ({...s, day: i})));
const nextStop = () => { const i = todayIdx(); const pool = i >= 0 ? D[i].stops.map(s => ({...s, day: i})) : allStops(); return pool.find(s => !done[s.id]) || null; };

// ---------- chủ đề sáng / tối ----------
const themes = ['auto', 'light', 'dark'];
let theme = store.get('theme', 'auto');
const applyTheme = () => {
  if (theme === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.dataset.theme = theme;
  $('#themeBtn').innerHTML = ic(theme === 'dark' ? 'moon' : theme === 'light' ? 'sun' : 'auto');
  $('#themeBtn').title = {auto: 'Theo máy', light: 'Sáng', dark: 'Tối'}[theme];
};
$('#themeBtn').addEventListener('click', () => { theme = themes[(themes.indexOf(theme) + 1) % 3]; store.set('theme', theme); applyTheme(); toast('Chế độ: ' + $('#themeBtn').title); });

// ---------- trạng thái mạng ----------
const netState = () => { const n = $('#net'); n.textContent = navigator.onLine ? '' : 'Ngoại tuyến'; n.className = 'net' + (navigator.onLine ? '' : ' off'); };
addEventListener('online', netState); addEventListener('offline', netState);

// ---------- tab ----------
const TABS = [['home', 'Trang chủ', 'home'], ['itinerary', 'Lịch trình', 'list'], ['map', 'Bản đồ', 'map'], ['stay', 'Lưu trú', 'bed'], ['tools', 'Công cụ', 'tool']];
$('#tabs').innerHTML = TABS.map(([id, l, i]) => `<a href="#${id}" data-tab="${id}">${ic(i)}<span>${l}</span></a>`).join('');
let dayPick = null, mapDay = -1, toolSec = 'charge';

// ============ HOME ============
function renderHome() {
  const start = new Date(T.start), now = new Date();
  const ns = nextStop(), ti = todayIdx();
  const nDone = Object.keys(done).filter(k => done[k]).length, nAll = allStops().length;
  view.innerHTML = `
  <section class="hero">${img('hero')}${credit('hero')}
    <p class="kicker">Sổ tay chuyến đi · 4 ngày 3 đêm</p>
    <h1>Hà Giang<br>EV Trip 2026</h1>
    <p style="margin-top:8px;opacity:.9">26 – 29/12/2026 · Vòng cung đá Đông Bắc</p>
    <div class="facts"><div>Xuất phát<b>Hà Nội</b></div><div>Xe<b>${esc(T.car)}</b></div><div>Thành viên<b>${T.people} người</b></div></div>
    <div class="countdown" id="cd"></div>
  </section>
  <div class="stats"><div><b>4</b><span>ngày</span></div><div><b>3</b><span>đêm</span></div><div><b>${T.people}</b><span>thành viên</span></div><div><b>1</b><span>xe điện VF8</span></div></div>
  ${ns ? `<h2>${ti >= 0 ? 'Điểm tiếp theo hôm nay' : 'Điểm đầu tiên'}</h2>
  <div class="driver"><span class="lbl">${esc(D[ns.day].label)} · ${esc(ns.t)}</span><h3>${esc(P[ns.p].n)}</h3><p style="opacity:.9">${esc(ns.d)}</p>
   <a class="btn sun big" href="${navFor(P[ns.p])}" target="_blank" rel="noopener">${ic('nav')} Chỉ đường bằng Google Maps</a>
   <button class="btn big" data-act="driver">${ic('car')} Chế độ tài xế (chữ lớn)</button></div>` : '<div class="card"><h3>Đã check-in tất cả các điểm</h3><p class="mute">Chúc mừng cả nhóm!</p></div>'}
  <h2>Tiến độ hành trình</h2>
  <div class="card stack"><div class="row"><span class="grow">${nDone}/${nAll} điểm đã check-in</span><b>${Math.round(nDone / nAll * 100)}%</b></div><div class="progress"><i style="width:${nDone / nAll * 100}%"></i></div></div>
  <h2>Hành trình của bạn</h2>
  <div class="days">${D.map((d, i) => `<a class="card dayrow" href="#itinerary" data-day="${i}"><span class="num">${String(i + 1).padStart(2, '0')}<small>${d.date.slice(8)}/12</small></span><span><b>${esc(d.title)}</b><br><span class="small mute">${esc(d.km)}${d.warn ? ' · <span style="color:var(--danger)">có cảnh báo</span>' : ''}</span></span><span>›</span></a>`).join('')}</div>
  <h2>Truy cập nhanh</h2>
  <div class="quick">
    <a class="qbtn" href="#itinerary" data-day="${ti >= 0 ? ti : 0}">${ic('cal')}Lịch trình hôm nay</a>
    <a class="qbtn" href="${dayRoute(D[ti >= 0 ? ti : 0])}" target="_blank" rel="noopener">${ic('map')}Mở Google Maps</a>
    <button class="qbtn" data-go="tools" data-sec="charge">${ic('bolt')}Trạm sạc gần nhất</button>
    <a class="qbtn" href="#stay">${ic('phone')}Gọi homestay</a>
    <button class="qbtn" data-go="tools" data-sec="pack">${ic('bag')}Checklist chuẩn bị</button>
    <button class="qbtn" data-go="tools" data-sec="sos">${ic('sos')}Khẩn cấp</button>
  </div>
  <h2>Hộ chiếu check-in</h2>
  <div class="stamps">${allStops().filter(s => P[s.p].type === 'sight').map(s => `<div class="stamp ${done[s.id] ? 'got' : ''}">${esc(P[s.p].n.split(/[–&(]/)[0])}</div>`).join('')}</div>
  <p class="small mute" style="margin-top:20px">Dữ liệu tra cứu ngày ${T.updated}. Thông tin ghi “chưa xác minh” cần gọi xác nhận trước chuyến đi.</p>`;
  tick();
}
function tick() {
  const el = $('#cd'); if (!el) return;
  const ms = new Date(T.start) - new Date();
  if (ms <= 0) { el.innerHTML = new Date() < new Date(T.end) ? '<div style="flex:1"><b>Đang trên đường</b><span>Chúc chuyến đi an toàn</span></div>' : '<div><b>Hoàn thành</b><span>Hẹn chuyến sau</span></div>'; return; }
  const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
  el.innerHTML = [[d, 'ngày'], [h, 'giờ'], [m, 'phút'], [s, 'giây']].map(([v, l]) => `<div><b>${String(v).padStart(2, '0')}</b><span>${l}</span></div>`).join('');
}
setInterval(tick, 1000);

// ============ LỊCH TRÌNH ============
function renderItin() {
  const ti = todayIdx(); const i = dayPick ?? (ti >= 0 ? ti : 0); dayPick = i; const d = D[i];
  view.innerHTML = `<h2>Lịch trình chi tiết</h2>
  <div class="chips" role="group" aria-label="Chọn ngày">${D.map((x, k) => `<button class="chip" aria-pressed="${k === i}" data-day="${k}">Ngày ${k + 1} · ${x.date.slice(8)}/12${k === ti ? ' · Hôm nay' : ''}</button>`).join('')}</div>
  <div class="fade stack">
   <div><h3 style="font-size:22px">${esc(d.title)}</h3><p class="mute">${esc(d.label)} · ${esc(d.route)} · ${esc(d.km)}</p></div>
   ${d.warn ? `<div class="warn"><b>Cảnh báo lịch trình:</b> ${esc(d.warn)}</div>` : ''}
   <div class="row"><a class="btn pri" href="${dayRoute(d)}" target="_blank" rel="noopener">${ic('map')} Cả tuyến ngày ${i + 1} trên Google Maps</a></div>
   <div class="tl">${d.stops.map(s => { const p = P[s.p]; const k = p.img; return `
    <div class="stop ${done[s.id] ? 'is-done' : ''}" id="${s.id}"><div class="dot">${done[s.id] ? ic('check') : esc(s.t.slice(0, 5))}</div>
     <div class="card"><div class="row"><span class="tag">${esc(s.t)}</span>${s.charge ? `<span class="tag ch">${ic('bolt').replace('<svg', '<svg style="width:12px;height:12px;vertical-align:-1px"')} Sạc</span>` : ''}${s.stay ? '<span class="tag">Lưu trú</span>' : ''}</div>
      <h3 style="margin-top:8px">${esc(p.n)}</h3>
      ${k ? `<div class="media">${img(k)}${credit(k)}</div>` : ''}
      <p>${esc(s.d)}</p>
      ${s.note ? `<p class="note" style="margin-top:8px">${esc(s.note)}</p>` : ''}
      ${s.warn ? `<p class="warn" style="margin-top:8px">${esc(s.warn)}</p>` : ''}
      <div class="btns" style="margin-top:12px"><a class="btn pri" href="${navFor(p)}" target="_blank" rel="noopener">${ic('nav')} Chỉ đường</a>
       <button class="btn ${done[s.id] ? 'done' : ''}" data-check="${s.id}">${ic('check')} ${done[s.id] ? 'Đã đến' : 'Đánh dấu đã đến'}</button></div>
      ${s.stay ? `<a class="btn" style="margin-top:8px;width:100%" href="#stay">${ic('bed')} Xem homestay đêm nay</a>` : ''}
     </div></div>`; }).join('')}</div>
   <p class="small mute">Giờ là dự kiến theo kế hoạch, chưa kiểm tra bằng điều hướng thực tế. Mặt trời lặn khoảng ${T.sunset}.</p>
  </div>`;
}

// ============ BẢN ĐỒ (vẽ offline bằng SVG) ============
const COL = {sight: '#c8553d', charge: '#e0a800', stay: '#3b6fb6', city: '#2f4a2c'};
const DAYCOL = ['#7a5c3e', '#c8553d', '#2f6f8f', '#6b4f9e'];
function renderMap() {
  view.innerHTML = `<h2>Bản đồ hành trình</h2>
  <div class="chips" role="group" aria-label="Lọc theo ngày"><button class="chip" aria-pressed="${mapDay === -1}" data-mday="-1">Toàn tuyến</button>${D.map((d, k) => `<button class="chip" aria-pressed="${mapDay === k}" data-mday="${k}">Ngày ${k + 1}</button>`).join('')}</div>
  <div class="map-wrap"><svg id="mapSvg" role="img" aria-label="Sơ đồ các điểm trên hành trình"></svg></div>
  <div class="legend"><span style="--c:${COL.sight}">Tham quan</span><span style="--c:${COL.charge}">Trạm sạc</span><span style="--c:${COL.stay}">Nơi ở</span><span style="--c:${COL.city}">Thị trấn</span></div>
  <div class="stack"><a class="btn pri big" href="${mapDay >= 0 ? dayRoute(D[mapDay]) : gGrand()}" target="_blank" rel="noopener">${ic('map')} Mở ${mapDay >= 0 ? 'tuyến ngày ' + (mapDay + 1) : 'toàn tuyến'} trong Google Maps</a>
  <p class="small mute">Bản đồ này vẽ sẵn trong app nên vẫn xem được khi mất sóng. Vị trí điểm tham quan là gần đúng; nút chỉ đường tìm theo tên địa điểm. Chạm vào một điểm để xem chi tiết.</p></div>`;
  const svg = $('#mapSvg'); const ro = new ResizeObserver(() => drawMap(svg)); ro.observe(svg); drawMap(svg);
}
const gGrand = () => { const w = ['Quản Bạ', 'Yên Minh', 'Lũng Cú', 'Đồng Văn', 'Mèo Vạc', 'Mậu Duệ', 'Thành phố Hà Giang']; return `https://www.google.com/maps/dir/?api=1&origin=${enc('Hà Nội')}&destination=${enc('Hà Nội')}&waypoints=${enc(w.join('|'))}&travelmode=driving`; };
function drawMap(svg) {
  const W = svg.clientWidth, H = svg.clientHeight; if (!W) return;
  const days = mapDay >= 0 ? [mapDay] : D.map((_, i) => i);
  let pts = []; days.forEach(i => D[i].stops.forEach(s => pts.push({key: s.p, day: i, stay: !!s.stay})));
  const chg = C.filter(c => c.ll).map(c => ({ch: c}));
  // khung nhìn: các điểm của ngày đã chọn; ở toàn tuyến bỏ Hà Nội/Tuyên Quang ra khỏi khung để vùng cao không bị bé
  let frame = pts.map(p => P[p.key].ll);
  if (mapDay === -1) frame = frame.filter(ll => ll[0] > 22.3);
  const la = frame.map(l => l[0]), lo = frame.map(l => l[1]);
  let [a0, a1, o0, o1] = [Math.min(...la), Math.max(...la), Math.min(...lo), Math.max(...lo)];
  const k = Math.cos(23 * Math.PI / 180), pad = 46;
  const sx = (W - pad * 2) / Math.max((o1 - o0) * k, .02), sy = (H - pad * 2) / Math.max(a1 - a0, .02), sc = Math.min(sx, sy);
  const cx = (o0 + o1) / 2, cy = (a0 + a1) / 2;
  const X = o => W / 2 + (o - cx) * k * sc, Y = a => H / 2 - (a - cy) * sc;
  const inV = (x, y) => x > -10 && x < W + 10 && y > -10 && y < H + 10;
  let out = '';
  days.forEach(i => { const st = D[i].stops; const path = st.map(s => P[s.p].ll).map(([a, o]) => `${X(o).toFixed(1)},${Y(a).toFixed(1)}`).join(' '); out += `<polyline points="${path}" fill="none" stroke="${DAYCOL[i]}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".75" stroke-dasharray="${i % 2 ? '8 5' : ''}"/>`; });
  for (const c of chg) { const [a, o] = c.ch.ll, x = X(o), y = Y(a); if (!inV(x, y)) continue; out += `<g class="mk" data-ch="${C.indexOf(c.ch)}" style="cursor:pointer"><rect x="${x - 9}" y="${y - 9}" width="18" height="18" rx="4" fill="${COL.charge}" stroke="#fff" stroke-width="2"/><path d="M${x + 1} ${y - 6}l-5 7h4l-1 5 5-7h-4z" fill="#1e2a12"/></g>`; }
  const seen = new Set(); const labels = [];
  for (const p of pts) { if (seen.has(p.key)) continue; seen.add(p.key); const pl = P[p.key]; const [a, o] = pl.ll, x = X(o), y = Y(a); if (!inV(x, y)) { continue; }
    const col = p.stay ? COL.stay : COL[pl.type] || COL.sight;
    out += `<g class="mk" data-p="${p.key}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="16" fill="transparent"/><circle cx="${x}" cy="${y}" r="${pl.type === 'city' ? 8 : 7}" fill="${col}" stroke="#fff" stroke-width="2.5"/></g>`;
    labels.push({x, y, t: pl.n.split(/[–&(]/)[0].trim()}); }
  // nhãn: tránh chồng đơn giản
  const placed = [];
  for (const l of labels) { let ty = l.y - 12; const w = l.t.length * 6.6; let tx = Math.min(Math.max(l.x - w / 2, 4), W - w - 4);
    for (let n = 0; n < 4 && placed.some(r => Math.abs(r.x - tx) < (r.w + w) / 2 + 2 && Math.abs(r.y - ty) < 14); n++) ty += n % 2 ? -30 : 30;
    placed.push({x: tx, y: ty, w}); out += `<text x="${tx}" y="${ty}" font-size="12" font-weight="600" fill="currentColor" stroke="var(--bg)" stroke-width="3" paint-order="stroke" pointer-events="none">${esc(l.t)}</text>`; }
  if (mapDay === -1) out += `<text x="${W - 8}" y="${H - 10}" text-anchor="end" font-size="12" fill="currentColor" opacity=".7">↓ Hà Nội, Tuyên Quang ở phía nam</text>`;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = out;
}
function openPlace(key) {
  const p = P[key]; const stops = allStops().filter(s => s.p === key);
  openSheet(`${p.img ? `<div class="media">${img(p.img)}${credit(p.img)}</div>` : ''}<h3 style="font-size:22px">${esc(p.n)}</h3>
  <p class="mute small" style="margin:4px 0 10px">${stops.map(s => `Ngày ${s.day + 1} · ${esc(s.t)}`).join(' · ')}</p>
  ${stops.map(s => `<p style="margin-bottom:6px">${esc(s.d)}</p>`).join('')}
  <div class="btns" style="margin-top:12px"><a class="btn pri" href="${navFor(p)}" target="_blank" rel="noopener">${ic('nav')} Chỉ đường</a><button class="btn" data-close>Đóng</button></div>`);
}
function openCharger(i) {
  const c = C[i];
  openSheet(`<span class="tag ch">Trạm sạc · ${esc(c.area)}</span><h3 style="font-size:22px;margin-top:8px">${esc(c.n)}</h3><p class="mute">${esc(c.addr)}</p>
  <p style="margin-top:8px"><b>${esc(c.pw)}</b> · Giờ mở: ${esc(c.h)}</p>${c.warn ? `<p class="warn" style="margin-top:8px">${esc(c.warn)}</p>` : ''}
  <p class="small mute" style="margin-top:8px">Theo evcs.vn ngày ${T.updated}. Trạng thái trống/bận xem trên app VinFast hoặc V-Green.</p>
  <div class="btns" style="margin-top:12px"><a class="btn pri" href="${chNav(c)}" target="_blank" rel="noopener">${ic('nav')} Chỉ đường</a><button class="btn" data-close>Đóng</button></div>`);
}
const chNav = c => c.ll ? `https://www.google.com/maps/dir/?api=1&destination=${c.ll[0]},${c.ll[1]}&travelmode=driving` : gDir(c.addr);
function openSheet(html) { $('#sheetCard').innerHTML = html; $('#sheet').hidden = false; $('#sheetCard').focus?.(); }
const closeSheet = () => { $('#sheet').hidden = true; };

// ============ LƯU TRÚ ============
function renderStay() {
  view.innerHTML = `<h2>Khách sạn & homestay</h2>
  <div class="warn" style="border-color:var(--sun);background:color-mix(in srgb,var(--sun) 18%,var(--card))"><b>Nhớ xác nhận khi đặt:</b> chỗ đỗ xe cho VinFast VF8, phòng cho 4 người (2 giường đôi), máy sưởi hoặc chăn điện. Ngân sách dưới 2.000.000 ₫/đêm cho 4 người.</div>
  ${S.map(g => `<h2>Đêm ${g.night} · ${esc(g.area)}</h2><div class="stack">${g.items.map(h => `
   <article class="card stay-card">${h.img ? `<div class="media">${img(h.img)}${credit(h.img)}</div>` : ''}<div class="body">
    <h3>${esc(h.n)}</h3><p class="mute small">${esc(h.addr)}</p>
    <p>${h.phone ? `<b>${esc(h.phone)}</b>${h.phone2 ? ' · ' + esc(h.phone2) : ''}` : '<span class="tag unv">Số điện thoại chưa xác minh</span>'}</p>
    <ul class="clean small">${h.facts.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
    <p class="small"><b>Giá:</b> ${esc(h.price)}</p>
    <div class="btns">${h.phone ? `<a class="btn pri" href="${telHref(h.phone)}">${ic('phone')} Gọi ngay</a>` : `<button class="btn" disabled>${ic('phone')} Chưa có số</button>`}
     ${h.fb ? `<a class="btn" href="${esc(h.fb)}" target="_blank" rel="noopener">${ic('chat')} Facebook</a>` : `<button class="btn" disabled>${ic('chat')} Chưa có</button>`}
     <a class="btn" href="${esc(h.mapsUrl || gSearch(h.maps))}" target="_blank" rel="noopener">${ic('map')} Google Maps</a>
     <a class="btn sun" href="${esc(h.book || h.web)}" target="_blank" rel="noopener">${ic('link')} Đặt phòng</a></div>
    <p class="small mute">Nguồn: ${esc(h.src)}.</p></div></article>`).join('')}</div>`).join('')}
  <p class="small mute" style="margin-top:16px">Nếu nút Gọi không mở được, hãy bấm giữ số điện thoại để sao chép.</p>`;
}

// ============ CÔNG CỤ ============
const SECS = [['charge', 'Trạm sạc'], ['battery', 'Pin xe'], ['weather', 'Thời tiết'], ['pack', 'Hành lý'], ['money', 'Chi phí'], ['journal', 'Nhật ký'], ['notes', 'Ghi chú nhóm'], ['sos', 'Khẩn cấp']];
function renderTools() {
  view.innerHTML = `<h2>Công cụ chuyến đi</h2><div class="tools-nav"><div class="chips">${SECS.map(([k, l]) => `<button class="chip" aria-pressed="${k === toolSec}" data-sec="${k}">${l}</button>`).join('')}</div></div><div id="sec" class="fade"></div>`;
  ({charge: secCharge, battery: secBattery, weather: secWeather, pack: secPack, money: secMoney, journal: secJournal, notes: secNotes, sos: secSos})[toolSec]();
}
const km = (a, b) => { const R = 6371, r = x => x * Math.PI / 180; const dA = r(b[0] - a[0]), dO = r(b[1] - a[1]); return 2 * R * Math.asin(Math.sqrt(Math.sin(dA / 2) ** 2 + Math.cos(r(a[0])) * Math.cos(r(b[0])) * Math.sin(dO / 2) ** 2)); };
function secCharge() {
  const areas = [...new Set(C.map(c => c.area))];
  $('#sec').innerHTML = `<button class="btn pri big" id="nearBtn">${ic('bolt')} Tìm trạm sạc gần nhất</button>
  <p class="small mute" style="margin:8px 0 4px">Dùng GPS của điện thoại (cần cho phép). Danh sách theo evcs.vn ngày ${T.updated}; không có trạng thái thời gian thực. Trước khi đến, mở app <b>VinFast</b> hoặc <b>V-Green</b> để xem cổng trống.</p>
  <div id="near"></div>
  ${areas.map(a => `<h2>${esc(a)}</h2><div class="stack">${C.map((c, i) => c.area === a ? chCard(c, i) : '').join('')}</div>`).join('')}`;
  $('#nearBtn').onclick = () => locate(pos => {
    const me = [pos.coords.latitude, pos.coords.longitude];
    const list = C.map((c, i) => ({c, i, d: c.ll ? km(me, c.ll) : 1e9})).sort((a, b) => a.d - b.d).slice(0, 3);
    $('#near').innerHTML = `<h2>Gần bạn nhất</h2><div class="stack">${list.map(x => chCard(x.c, x.i, x.d)).join('')}</div><p class="small mute">Khoảng cách theo đường chim bay; đường đèo thực tế dài hơn nhiều.</p>`;
  });
}
const chCard = (c, i, d) => `<div class="card stack" style="gap:6px"><div class="row"><h3 class="grow">${esc(c.n)}</h3>${d != null && d < 1e8 ? `<b>${d.toFixed(1)} km</b>` : ''}</div><p class="small mute">${esc(c.addr)}</p><p class="small"><b>${esc(c.pw)}</b> · ${esc(c.h)}</p>${c.warn ? `<p class="small" style="color:var(--danger)">${esc(c.warn)}</p>` : ''}<a class="btn pri" href="${chNav(c)}" target="_blank" rel="noopener">${ic('nav')} Chỉ đường</a></div>`;
function locate(ok) {
  if (!navigator.geolocation) { toast('Thiết bị không hỗ trợ GPS'); return; }
  toast('Đang lấy vị trí…');
  navigator.geolocation.getCurrentPosition(ok, () => toast('Không lấy được vị trí. Hãy cho phép định vị cho trang này.'), {enableHighAccuracy: true, timeout: 15000, maximumAge: 60000});
}
function secBattery() {
  const last = battery[battery.length - 1]; const ns = nextStop();
  $('#sec').innerHTML = `<div class="card stack"><h3>Pin hiện tại</h3>
   <div class="row"><input id="batPct" type="number" min="0" max="100" inputmode="numeric" placeholder="%" value="${last ? last.pct : ''}" style="max-width:110px"><input id="batAt" placeholder="Đang ở đâu? (vd: Yên Minh)" value="${ns ? esc(P[ns.p].n) : ''}"></div>
   <div class="row"><select id="batKind"><option value="đi">Ghi nhận khi đang đi</option><option value="đến">Vừa đến nơi</option><option value="sạc xong">Sạc xong</option></select><button class="btn pri" id="batSave">Lưu</button></div>
   <div id="batMsg"></div></div>
  ${ns ? `<p class="note" style="margin-top:12px">Điểm tiếp theo: <b>${esc(P[ns.p].n)}</b>. App không ước tính pin khi đến vì chưa có dữ liệu tiêu thụ thực tế của VF8 trên đường đèo. Nhật ký bên dưới sẽ giúp nhóm tự rút ra mức tiêu thụ.</p>` : ''}
  <p class="warn" style="margin-top:12px">Nhắc: kiểm tra pin trước mỗi chặng đèo (Quản Bạ, Mã Pì Lèng, Mậu Duệ). Giữ trên 30% khi vào đèo; trạm vùng cao ít cổng.</p>
  <h2>Nhật ký pin</h2>
  ${battery.length ? `<table><tr><th>Lúc</th><th>Nơi</th><th class="num">Pin</th><th></th></tr>${battery.slice().reverse().map((b, k) => `<tr><td class="small">${esc(b.time)}</td><td>${esc(b.at)}<br><span class="small mute">${esc(b.kind)}</span></td><td class="num"><b>${b.pct}%</b></td><td class="num"><button class="btn" style="min-height:36px;padding:0 10px" data-delbat="${battery.length - 1 - k}" aria-label="Xóa">×</button></td></tr>`).join('')}</table>` : '<p class="mute">Chưa có bản ghi.</p>'}`;
  const msg = p => { $('#batMsg').innerHTML = p == null || p === '' ? '' : +p < 30 ? `<p class="warn">Pin ${p}%: dưới 30%, hãy tìm trạm sạc ngay.</p>` : `<p class="small mute">Pin ${p}%.</p>`; };
  msg(last?.pct);
  $('#batPct').oninput = e => msg(e.target.value);
  $('#batSave').onclick = () => { const v = +$('#batPct').value; if (!(v >= 0 && v <= 100) || $('#batPct').value === '') { toast('Nhập pin từ 0 đến 100'); return; }
    const d = new Date(); battery.push({pct: v, at: $('#batAt').value.trim() || '—', kind: $('#batKind').value, time: `${d.getDate()}/${d.getMonth() + 1} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`});
    store.set('battery', battery); toast('Đã lưu mức pin'); secBattery(); };
}
const WX = [['Hà Giang', 22.8233, 104.9836], ['Quản Bạ', 23.0665, 104.998], ['Yên Minh', 23.1205, 105.142], ['Đồng Văn', 23.2777, 105.3618], ['Lũng Cú', 23.364, 105.3163], ['Mèo Vạc', 23.161, 105.4083]];
const WCODE = c => c === 0 ? 'Trời quang' : c <= 3 ? 'Có mây' : c <= 48 ? 'Sương mù' : c <= 57 ? 'Mưa phùn' : c <= 67 ? 'Mưa' : c <= 77 ? 'Tuyết/băng' : c <= 82 ? 'Mưa rào' : 'Dông';
async function secWeather() {
  const cached = store.get('wx', null);
  $('#sec').innerHTML = `<div id="wxBox"><p class="mute">Đang tải dự báo…</p></div>`;
  const draw = (data, when, stale) => {
    $('#wxBox').innerHTML = `<p class="small mute" style="margin-bottom:10px">${stale ? '<b style="color:var(--danger)">Chưa cập nhật được.</b> Đang hiện bản lưu lúc ' : 'Cập nhật lúc '}${esc(when)} · Nguồn Open-Meteo.</p>
    <div class="wx">${data.map(w => { const al = []; if (w.min <= 1) al.push('Nguy cơ băng giá'); else if (w.min < 8) al.push('Rét'); if (w.code >= 45 && w.code <= 48) al.push('Sương mù'); if (w.rain >= 50) al.push('Mưa · đường trơn');
      return `<div class="card"><p class="small mute">${esc(w.n)}</p><b>${Math.round(w.t)}°</b><p class="small">${WCODE(w.code)} · ${Math.round(w.min)}°–${Math.round(w.max)}°</p><p class="small mute">Mưa ${w.rain ?? '–'}%</p>${al.map(a => `<p class="small" style="color:var(--danger);font-weight:700">${a}</p>`).join('')}</div>`; }).join('')}</div>
    <p class="small mute" style="margin-top:10px">Dự báo cho hôm nay. Đường đèo cuối tháng 12 hay có sương mù buổi sáng; đi chậm, bật đèn sương mù.</p>`;
  };
  try {
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=' + WX.map(w => w[1]).join(',') + '&longitude=' + WX.map(w => w[2]).join(',') + '&current=temperature_2m,weather_code&daily=temperature_2m_min,temperature_2m_max,precipitation_probability_max&timezone=Asia%2FBangkok&forecast_days=1';
    const r = await fetch(url); if (!r.ok) throw 0; let j = await r.json(); if (!Array.isArray(j)) j = [j];
    const data = j.map((x, i) => ({n: WX[i][0], t: x.current.temperature_2m, code: x.current.weather_code, min: x.daily.temperature_2m_min[0], max: x.daily.temperature_2m_max[0], rain: x.daily.precipitation_probability_max[0]}));
    const when = new Date().toLocaleString('vi-VN'); store.set('wx', {data, when}); draw(data, when, false);
  } catch {
    if (cached) draw(cached.data, cached.when, true);
    else $('#wxBox').innerHTML = `<div class="warn"><b>Thời tiết chưa cập nhật.</b> Không kết nối được dịch vụ dự báo (mất mạng hoặc trang đang chạy trong khung bị chặn). App không hiển thị số liệu giả.</div><a class="btn" style="margin-top:10px" href="https://www.windy.com/23.278/105.362" target="_blank" rel="noopener">Xem dự báo trên Windy</a>`;
  }
}
function secPack() {
  const all = window.PACKING.flatMap(([, it]) => it), n = all.filter(x => packed[x]).length;
  $('#sec').innerHTML = `<div class="card stack"><div class="row"><b class="grow">Đã chuẩn bị ${n}/${all.length}</b><span>${Math.round(n / all.length * 100)}%</span></div><div class="progress"><i style="width:${n / all.length * 100}%"></i></div></div>
  ${window.PACKING.map(([g, it]) => `<h2>${esc(g)}</h2><div class="card">${it.map(x => `<label class="check"><input type="checkbox" data-pack="${esc(x)}" ${packed[x] ? 'checked' : ''}><span>${esc(x)}</span></label>`).join('')}</div>`).join('')}`;
}
function secMoney() {
  const tot = expenses.reduce((s, e) => s + e.amt, 0); const by = window.EXP_CATS.map(c => [c, expenses.filter(e => e.cat === c).reduce((s, e) => s + e.amt, 0)]).filter(x => x[1]);
  $('#sec').innerHTML = `<div class="card stack"><p class="mute">Tổng chi</p><p class="big-num">${money(tot)}</p><p>Mỗi người (chia ${T.people}): <b>${money(tot / T.people)}</b></p>
   ${by.length ? by.map(([c, v]) => `<div><div class="row small"><span class="grow">${esc(c)}</span><b>${money(v)}</b></div><div class="progress"><i style="width:${v / tot * 100}%;background:var(--earth)"></i></div></div>`).join('') : ''}</div>
  <form class="card stack" id="expForm" style="margin-top:12px"><h3>Thêm khoản chi</h3>
   <select id="expCat">${window.EXP_CATS.map(c => `<option>${esc(c)}</option>`).join('')}</select>
   <input id="expAmt" inputmode="numeric" placeholder="Số tiền (VNĐ), vd 350000" required>
   <input id="expNote" placeholder="Ghi chú (không bắt buộc)">
   <button class="btn pri big" type="submit">Thêm</button></form>
  <h2>Các khoản đã chi</h2>
  ${expenses.length ? `<table>${expenses.slice().reverse().map((e, k) => `<tr><td><b>${esc(e.cat)}</b><br><span class="small mute">${esc(e.note || '')} ${esc(e.time)}</span></td><td class="num">${money(e.amt)}</td><td class="num"><button class="btn" style="min-height:36px;padding:0 10px" data-delexp="${expenses.length - 1 - k}" aria-label="Xóa">×</button></td></tr>`).join('')}</table>
  <button class="btn" style="margin-top:12px" id="expCopy">Sao chép bảng chia tiền</button>` : '<p class="mute">Chưa có khoản chi.</p>'}`;
  $('#expForm').onsubmit = e => { e.preventDefault(); const amt = +$('#expAmt').value.replace(/[^\d]/g, ''); if (!amt) { toast('Nhập số tiền'); return; }
    const d = new Date(); expenses.push({cat: $('#expCat').value, amt, note: $('#expNote').value.trim(), time: `${d.getDate()}/${d.getMonth() + 1}`}); store.set('expenses', expenses); toast('Đã thêm ' + money(amt)); secMoney(); };
  const cp = $('#expCopy'); if (cp) cp.onclick = () => copy(`Chi phí Hà Giang EV Trip\n${by.map(([c, v]) => `${c}: ${money(v)}`).join('\n')}\nTổng: ${money(tot)}\nMỗi người: ${money(tot / T.people)}`);
}
// ---- nhật ký ảnh: IndexedDB ----
const idb = () => new Promise((res, rej) => { try { const r = indexedDB.open('hg-journal', 1); r.onupgradeneeded = () => r.result.createObjectStore('p', {keyPath: 'id'}); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } });
const jAll = async () => { const db = await idb(); return new Promise(r => { const q = db.transaction('p').objectStore('p').getAll(); q.onsuccess = () => r(q.result.sort((a, b) => b.id - a.id)); q.onerror = () => r([]); }); };
const jPut = async v => { const db = await idb(); return new Promise((r, j) => { const t = db.transaction('p', 'readwrite'); t.objectStore('p').put(v); t.oncomplete = r; t.onerror = j; }); };
const jDel = async id => { const db = await idb(); return new Promise(r => { const t = db.transaction('p', 'readwrite'); t.objectStore('p').delete(id); t.oncomplete = r; }); };
const shrink = file => new Promise((res, rej) => { const u = URL.createObjectURL(file); const im = new Image(); im.onload = () => { const s = Math.min(1, 1280 / Math.max(im.width, im.height)); const cv = document.createElement('canvas'); cv.width = im.width * s; cv.height = im.height * s; cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); URL.revokeObjectURL(u); cv.toBlob(b => b ? res(b) : rej(), 'image/jpeg', .82); }; im.onerror = rej; im.src = u; });
async function secJournal() {
  const places = [...new Set(allStops().map(s => s.p))];
  $('#sec').innerHTML = `<form class="card stack" id="jForm"><h3>Thêm khoảnh khắc</h3>
   <label class="btn sun big" style="cursor:pointer">${ic('cam')} Chụp hoặc chọn ảnh<input type="file" id="jFile" accept="image/*" hidden></label><p class="small mute" id="jName">Chưa chọn ảnh</p>
   <div class="row"><select id="jDay" style="flex:1">${D.map((d, i) => `<option value="${i}" ${i === Math.max(todayIdx(), 0) ? 'selected' : ''}>Ngày ${i + 1}</option>`).join('')}</select><select id="jPlace" style="flex:2">${places.map(p => `<option value="${p}">${esc(P[p].n)}</option>`).join('')}</select></div>
   <textarea id="jNote" rows="2" placeholder="Ghi chú ngắn"></textarea><button class="btn pri big" type="submit">Lưu vào nhật ký</button>
   <p class="small mute">Ảnh được thu nhỏ và lưu ngay trên điện thoại này, không tải lên đâu cả.</p></form>
  <h2>Nhật ký</h2><div class="journal" id="jList"><p class="mute">Đang mở…</p></div>`;
  $('#jFile').onchange = e => { $('#jName').textContent = e.target.files[0]?.name || 'Chưa chọn ảnh'; };
  $('#jForm').onsubmit = async e => { e.preventDefault(); const f = $('#jFile').files[0]; if (!f) { toast('Chọn ảnh trước'); return; }
    try { const blob = await shrink(f); await jPut({id: Date.now(), blob, day: +$('#jDay').value, place: $('#jPlace').value, note: $('#jNote').value.trim()}); toast('Đã lưu'); secJournal(); } catch { toast('Không lưu được ảnh trên trình duyệt này'); } };
  try { const all = await jAll(); $('#jList').innerHTML = all.length ? all.map(x => `<figure><img src="${URL.createObjectURL(x.blob)}" alt=""><figcaption><b>Ngày ${x.day + 1} · ${esc(P[x.place]?.n || '')}</b><br>${esc(x.note)}<br><button class="btn" style="min-height:32px;margin-top:6px;padding:0 10px" data-deljr="${x.id}">Xóa</button></figcaption></figure>`).join('') : '<p class="mute">Chưa có ảnh nào.</p>'; }
  catch { $('#jList').innerHTML = '<p class="warn">Trình duyệt này không cho lưu ảnh (IndexedDB bị chặn). Khi mở app từ màn hình chính iPhone thì dùng được.</p>'; }
}
function secNotes() {
  $('#sec').innerHTML = `<div class="card stack"><h3>Điều cần nhớ cho cả nhóm</h3><textarea id="notes" rows="10" placeholder="Vd: Mua vé thuyền Nho Quế, hỏi homestay giờ ăn tối…">${esc(store.get('notes', ''))}</textarea><p class="small mute">Tự lưu trên máy này. Bấm Sao chép để gửi cho cả nhóm.</p><button class="btn" id="notesCopy">Sao chép ghi chú</button></div>`;
  $('#notes').oninput = e => store.set('notes', e.target.value);
  $('#notesCopy').onclick = () => copy($('#notes').value);
}
function secSos() {
  const tonight = S.map(g => g.items.find(h => h.phone)).filter(Boolean);
  $('#sec').innerHTML = `<div class="stack">
   ${[['113', 'Công an'], ['114', 'Cứu hỏa, cứu nạn'], ['115', 'Cấp cứu']].map(([n, l]) => `<a class="btn danger big" href="tel:${n}">${ic('phone')} ${n} · ${l}</a>`).join('')}
   <button class="btn pri big" id="shareLoc">${ic('share')} Chia sẻ vị trí hiện tại</button><div id="locOut"></div>
   <h2>Thẻ khẩn cấp (xem được khi mất mạng)</h2>
   <div class="card stack small"><p><b>Xe:</b> ${esc(T.car)} · ${T.people} người · ${esc(T.title)}</p>
    ${S.map(g => `<p><b>Đêm ${g.night} (${esc(g.area)}):</b> ${g.items.map(h => `${esc(h.n)}${h.phone ? ' – ' + esc(h.phone) : ''}`).join('; ')}</p>`).join('')}
    <p><b>Trạm sạc vùng cao:</b> Cán Tỷ (06–21h), Làng Đá – Hữu Vinh, Đồng Văn (Đường 3/2), Mèo Vạc (Đường Hạnh Phúc).</p>
    <p><b>Lịch:</b> ${D.map((d, i) => `N${i + 1} ${esc(d.title)}`).join(' · ')}</p></div>
   <button class="btn" id="sosCopy">Sao chép thẻ khẩn cấp</button>
   <p class="small mute">Nếu nút gọi không hoạt động, hãy bấm số trực tiếp trên điện thoại.</p></div>`;
  $('#shareLoc').onclick = () => locate(async pos => { const u = `https://maps.google.com/?q=${pos.coords.latitude.toFixed(6)},${pos.coords.longitude.toFixed(6)}`; const text = 'Vị trí của mình lúc này: ' + u;
    $('#locOut').innerHTML = `<p class="note">${esc(u)}</p>`;
    try { await navigator.share({text}); } catch { copy(text); } });
  $('#sosCopy').onclick = () => copy($('#sec .card').innerText);
}

// ============ chế độ tài xế ============
function driver() {
  const ns = nextStop(); if (!ns) return; const p = P[ns.p];
  openSheet(`<div class="driver" style="min-height:60vh;align-content:center"><span class="lbl">Điểm tiếp theo · ${esc(ns.t)}</span><h3 style="font-size:36px;line-height:1.1">${esc(p.n)}</h3>
  <p style="font-size:18px;opacity:.9">${esc(ns.d)}</p>
  <a class="btn sun big" style="min-height:72px;font-size:20px" href="${navFor(p)}" target="_blank" rel="noopener">${ic('nav')} Mở Google Maps</a>
  <button class="btn big" data-check="${ns.id}" data-after="driver">${ic('check')} Đã đến nơi</button><button class="btn big" data-close>Thoát</button></div>
  <p class="small mute" style="margin-top:10px">Người ngồi ghế phụ thao tác giúp tài xế. Quãng đường còn lại xem trong Google Maps.</p>`);
}

// ============ điều phối ============
function route() {
  closeSheet(); const h = location.hash.slice(1); const tab = TABS.some(t => t[0] === h) ? h : 'home';
  document.querySelectorAll('#tabs a').forEach(a => a.toggleAttribute('aria-current', false) || (a.dataset.tab === tab && a.setAttribute('aria-current', 'page')));
  ({home: renderHome, itinerary: renderItin, map: renderMap, stay: renderStay, tools: renderTools})[tab]();
  window.scrollTo(0, 0); showChip();
}
const showChip = () => document.querySelectorAll('.chip[aria-pressed=true]').forEach(c => { const r = c.parentElement; r.scrollLeft = c.offsetLeft - r.clientWidth / 2 + c.clientWidth / 2; });
document.addEventListener('click', e => {
  const t = e.target.closest('[data-day],[data-check],[data-mday],[data-sec],[data-go],[data-p],[data-ch],[data-close],[data-act],[data-delexp],[data-delbat],[data-deljr]');
  if (!t) { if (e.target.id === 'sheet') closeSheet(); return; }
  const ds = t.dataset;
  if (ds.check) { done[ds.check] = !done[ds.check]; store.set('done', done); toast(done[ds.check] ? 'Đã check-in' : 'Đã bỏ đánh dấu'); if (ds.after === 'driver') { closeSheet(); route(); return; } if (location.hash === '#itinerary') { const y = scrollY; renderItin(); scrollTo(0, y); } else route(); return; }
  if (ds.mday != null) { mapDay = +ds.mday; renderMap(); showChip(); return; }
  if (ds.day != null) { dayPick = +ds.day; if (location.hash === '#itinerary') { renderItin(); showChip(); } return; }
  if (ds.go) { e.preventDefault(); toolSec = ds.sec || toolSec; if (location.hash === '#' + ds.go) route(); else location.hash = ds.go; return; }
  if (ds.sec) { toolSec = ds.sec; renderTools(); showChip(); return; }
  if (ds.p) { openPlace(ds.p); return; }
  if (ds.ch) { openCharger(+ds.ch); return; }
  if (ds.close != null) { closeSheet(); return; }
  if (ds.act === 'driver') { driver(); return; }
  if (ds.delexp) { expenses.splice(+ds.delexp, 1); store.set('expenses', expenses); secMoney(); return; }
  if (ds.delbat) { battery.splice(+ds.delbat, 1); store.set('battery', battery); secBattery(); return; }
  if (ds.deljr) { jDel(+ds.deljr).then(secJournal); return; }
});
document.addEventListener('change', e => { const k = e.target.dataset?.pack; if (k) { packed[k] = e.target.checked; store.set('packed', packed); secPack(); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });
addEventListener('hashchange', route);

applyTheme(); netState(); route();

// PWA: bộ nhớ đệm ngoại tuyến (chỉ hoạt động khi chạy trên hosting HTTPS riêng)
if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude|anthropic/.test(location.hostname)) { navigator.serviceWorker.register('sw.js').catch(() => {}); }
}
