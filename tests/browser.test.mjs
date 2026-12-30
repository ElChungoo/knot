// Runs the real app in a browser against the Firebase emulators. TOOLS holds playwright-core and firebase; BACKUP is a backup file to restore.
import test, { after } from 'node:test'; import assert from 'node:assert/strict';
import http from 'node:http'; import { readFile } from 'node:fs/promises'; import path from 'node:path';
import { createRequire } from 'node:module';
const { chromium } = createRequire(process.env.TOOLS + '/x.js')('playwright-core');
const ROOT = path.resolve(import.meta.dirname, '..'), PORT = 5174, URL_ = `http://localhost:${PORT}/knot/`, OWNER = 'owner@example.com';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const server = http.createServer(async (q, s) => {
  let f = new URL(q.url, URL_).pathname.replace('/knot/', ''); if (!f) f = 'index.html';
  try {
    let b = await readFile(path.join(ROOT, f));
    if (f === 'index.html') b = String(b).replace("connect-src 'self'", "connect-src 'self' http://127.0.0.1:9099 http://127.0.0.1:8080");
    if (f === 'config.js') b = `export const firebase={apiKey:'demo',projectId:'demo-knot',appId:'x'};export const googleClientId='cid';export const emulator={auth:'http://127.0.0.1:9099',host:'127.0.0.1',port:8080};`;
    s.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'text/plain' }).end(b);
  } catch { s.writeHead(404).end(); }
}).listen(PORT);
// the emulator enforces the rules with the made-up owner address
await fetch('http://127.0.0.1:8080/emulator/v1/projects/demo-knot:securityRules', { method: 'PUT', body: JSON.stringify({ rules: { files: [{ name: 'firestore.rules',
  content: (await readFile(path.join(ROOT, 'firestore.rules'), 'utf8')).replace('OWNER_EMAIL', OWNER) }] } }) });
await fetch('http://127.0.0.1:8080/emulator/v1/projects/demo-knot/databases/(default)/documents', { method: 'DELETE' });
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-proxy-server'] });
after(async () => { await browser.close(); server.close(); server.closeAllConnections(); });
const b64u = o => Buffer.from(JSON.stringify(o)).toString('base64url');
async function device(email = OWNER, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true, ...opts }), page = await ctx.newPage(), log = [];
  page.on('console', m => m.type() === 'error' && log.push(m.text())); page.on('pageerror', e => log.push('PAGE ' + e));
  // stands in for Google's sign-in page
  await ctx.route('https://accounts.google.com/**', r => {
    const u = new URL(r.request().url()).searchParams;
    const jwt = b64u({ alg: 'none', typ: 'JWT' }) + '.' + b64u({ iss: 'https://accounts.google.com', aud: 'cid', sub: 'g-' + email, email, email_verified: true, nonce: u.get('nonce') }) + '.';
    return r.fulfill({ status: 302, headers: { location: u.get('redirect_uri') + '#state=' + u.get('state') + '&id_token=' + jwt } });
  });
  await page.goto(URL_);
  await page.click('text=Sign in with Google');
  return { ctx, page, log };
}
const saved = p => p.waitForFunction(() => document.querySelector('#save')?.textContent === 'Saved', null, { timeout: 20000 });
const cards = p => p.locator('#world .card').count();
const loadedPictures = p => p.waitForFunction(() => { const i = [...document.querySelectorAll('#world .card img')]; return i.every(x => x.complete && x.naturalWidth > 1); }, null, { timeout: 20000 });
let pc, phone;

test('the owner signs in and writes a note that reaches a second device', async () => {
  pc = await device(); const p = pc.page; await saved(p);
  await p.keyboard.press('n'); await p.mouse.click(700, 400); await p.keyboard.type('Hello from the computer'); await p.mouse.click(1200, 700); await saved(p);
  phone = await device(OWNER, { viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true });
  await phone.page.waitForSelector('text=Hello from the computer');
});
test('no button asks Claude or searches online', async () => {
  const p = pc.page; await p.keyboard.press('l'); await p.mouse.click(500, 600);
  await p.waitForSelector('.card [data-a=upload]');
  assert.equal(await p.locator('[data-a=lookup],[data-d=lookup],[data-d=draft],#capAI').count(), 0);
});
test('a picture is saved and shown on the second device', async () => {
  const p = pc.page; const png = await p.screenshot({ clip: { x: 0, y: 0, width: 300, height: 200 } });
  await p.keyboard.press('Escape'); await p.keyboard.press('i'); await p.mouse.click(300, 700);
  await p.locator('.card [data-a=upload]').last().click().catch(() => {});
  await p.setInputFiles('#file', { name: 'a.png', mimeType: 'image/png', buffer: png }); await loadedPictures(p);
  await p.waitForSelector('#world .card .pic img[src^="blob:"]'); await saved(p);
  await phone.page.waitForSelector('#world .card .pic img[src^="blob:"]', { state: 'attached', timeout: 20000 });
});
test('a backup of the old boards restores, with its pictures, and backs up again', async () => {
  const p = pc.page, backup = JSON.parse(await readFile(process.env.BACKUP, 'utf8'));
  await p.setInputFiles('#json', process.env.BACKUP); await p.waitForSelector('text=Backup restored', { timeout: 60000 }); await saved(p);
  await p.click('#fit'); await loadedPictures(p); await p.screenshot({ path: process.env.TOOLS + '/pc.png' });
  const [d] = await Promise.all([p.waitForEvent('download'), p.click('#more').then(() => p.click('#backup'))]);
  const out = JSON.parse(await readFile(await d.path(), 'utf8'));
  for (const id of Object.keys(backup).filter(k => k !== 'pictures' && k !== 's-theme')) assert.ok(out[id], id);
  assert.equal(Object.keys(out.pictures).filter(k => k in backup.pictures).length, Object.keys(backup.pictures).length);
  const fresh = await device(); await saved(fresh.page);
  await fresh.page.waitForFunction(n => document.querySelectorAll('#tree button').length >= n, Object.values(backup).filter(r => r.k === 'board').length);
  await fresh.ctx.close();
});
test('it opens and keeps edits without internet', async () => {
  const p = pc.page; await p.evaluate(() => navigator.serviceWorker.ready); await p.reload(); await saved(p);
  const before = await cards(p);
  await pc.ctx.setOffline(true); await p.reload(); await p.waitForSelector('#world .card'); assert.equal(await cards(p), before);
  await p.click('#fit'); await p.keyboard.press('n'); await p.mouse.click(1300, 800); await p.keyboard.type('Written offline'); await p.mouse.click(1200, 200);
  await p.waitForSelector('text=changes will sync'); await p.reload(); await p.waitForSelector('text=Written offline');
  await pc.ctx.setOffline(false); await saved(p); await phone.page.waitForSelector('text=Written offline', { state: 'attached', timeout: 30000 });
});
test('another Google account is turned away', async () => {
  const x = await device('someone@example.com'); await x.page.waitForSelector('text=This is not your Knot');
  assert.equal(await x.page.locator('#world').count(), 0); await x.ctx.close();
});
test('signing out leaves nothing on the device', async () => {
  const p = phone.page; await p.click('#more'); await p.click('#signOut'); await p.waitForSelector('text=Sign in with Google');
  assert.equal(await p.evaluate(() => caches.has('knot-pictures')), false);
});
test('no errors on the owner’s devices', () => {
  const real = [...pc.log, ...phone.log].filter(e => !/ERR_INTERNET_DISCONNECTED|Failed to load resource|WebChannel|Could not reach Cloud Firestore/.test(e));
  assert.deepEqual(real, []);
});
