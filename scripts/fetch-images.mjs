// Tải ảnh địa danh (Wikimedia Commons) về thư mục img/ để app xem được khi mất mạng.
// Chạy: node scripts/fetch-images.mjs  (GitHub Action "Tải ảnh" chạy sẵn việc này)
import fs from 'node:fs';
import vm from 'node:vm';
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(new URL('../data.js', import.meta.url), 'utf8'), ctx);
for (const [key, m] of Object.entries(ctx.window.IMAGES)) {
  const out = new URL(`../img/${key}.jpg`, import.meta.url);
  if (fs.existsSync(out) && fs.statSync(out).size > 20000) { console.log('đã có', key); continue; }
  let r;
  for (let n = 0; n < 4; n++) {
    r = await fetch(m.u, { headers: { 'User-Agent': 'HaGiangTripApp/1.0 (personal trip planner)' } });
    if (r.status !== 429) break;
    await new Promise(s => setTimeout(s, 15000 * (n + 1)));
  }
  if (!r.ok) { console.log('lỗi', key, r.status); continue; }
  fs.writeFileSync(out, Buffer.from(await r.arrayBuffer()));
  console.log('tải xong', key);
  await new Promise(s => setTimeout(s, 5000));
}
