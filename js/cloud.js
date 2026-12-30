// The app talks to storage through the same small interface it used as a Claude page (database, user id, pictures, downloads).
// This file provides that interface from the owner's Firebase project.
import { collection, deleteDoc, doc, getDoc, onSnapshot, setDoc } from '../vendor/firebase.js';

const PICTURES = 'knot-pictures';
const LIMIT = 1000000; // the database refuses a record over 1 MiB
const id = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('');
const base64 = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.split(',')[1]); r.onerror = no; r.readAsDataURL(blob); });
const toBlob = p => new Blob([Uint8Array.from(atob(p.data), c => c.charCodeAt(0))], { type: p.type });
const key = pic => new URL('_picture/' + pic, location.href).href;

// a smaller copy of a picture that would not fit in one record
async function fit(blob) {
  if ((await base64(blob)).length <= LIMIT) return blob;
  if (blob.type === 'image/gif') throw new Error('this animation is too large (about 700 KB at most)');
  const bmp = await createImageBitmap(blob);
  for (const side of [1600, 1200, 900, 600]) {
    const k = Math.min(1, side / Math.max(bmp.width, bmp.height)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(bmp.width * k)); c.height = Math.max(1, Math.round(bmp.height * k));
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    const small = await new Promise(ok => c.toBlob(ok, 'image/webp', .8));
    if (small && (await base64(small)).length <= LIMIT) return small;
  }
  throw new Error('this picture is too large');
}

export function connect(db, uid, { status }) {
  const records = collection(db, 'users', uid, 'records'), picture = pic => doc(db, 'users', uid, 'pictures', pic);
  const failed = e => { console.error(e); status(e?.code === 'resource-exhausted' ? 'Not saved: today’s free limit is used up' : 'Not saved. Reload the page to try again.', true); };

  // writes are kept on this device first and sent when there is a connection, so nothing waits for the server
  const dbApi = { collection: () => ({
    doc: name => ({
      set: data => { setDoc(doc(records, name), data).catch(failed); return Promise.resolve(); },
      delete: () => { deleteDoc(doc(records, name)).catch(failed); return Promise.resolve(); },
    }),
    onSnapshot: (next, error) => onSnapshot(records, { includeMetadataChanges: true }, snap => {
      next(snap);
      if (!navigator.onLine) status(snap.metadata.hasPendingWrites ? 'Offline: changes will sync' : 'Offline');
      else if (!snap.metadata.fromCache && !snap.metadata.hasPendingWrites) status('Saved');
    }, error),
  }) };

  // each picture is downloaded once, then kept on this device
  async function read(pic) {
    const kept = await caches.match(key(pic), { cacheName: PICTURES });
    if (kept) { const blob = await kept.blob(); return { type: blob.type, data: await base64(blob) }; }
    const snap = await getDoc(picture(pic));
    if (!snap.exists()) return null;
    const p = snap.data();
    await keep(pic, toBlob(p));
    return { type: p.type, data: p.data };
  }
  const keep = async (pic, blob) => (await caches.open(PICTURES)).put(key(pic), new Response(blob, { headers: { 'content-type': blob.type } }));
  async function put(pic, p) {
    const blob = await fit(toBlob(p));
    await keep(pic, blob);
    setDoc(picture(pic), { type: blob.type, data: await base64(blob) }).catch(failed);
  }

  const urls = new Map(), loading = new Set();
  const waiting = pic => 'img/blank.svg#' + encodeURIComponent(pic);
  function url(pic) {
    if (urls.has(pic)) return urls.get(pic);
    if (!loading.has(pic)) {
      loading.add(pic);
      read(pic).then(p => {
        if (!p) return;
        const u = URL.createObjectURL(toBlob(p)); urls.set(pic, u);
        document.querySelectorAll('img[src="' + waiting(pic) + '"]').forEach(i => { i.src = u; });
        if (pic === 'silk') document.documentElement.style.setProperty('--silk-img', 'url(' + u + ')');
      }).catch(e => { if (navigator.onLine) console.error(e); }).finally(() => loading.delete(pic));
    }
    return waiting(pic);
  }

  const assets = {
    upload: async blob => { const pic = id(); await put(pic, { type: blob.type, data: await base64(blob) }); return { id: pic }; },
    read, put,
  };
  const downloads = { save: async ({ filename, data }) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' })); a.download = filename;
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  } };
  const api = { db: dbApi, user: { id: async () => uid }, assets, downloads };
  return { url, claude: { use: async name => api[name] || null } };
}
export const forgetPictures = () => caches.delete(PICTURES);
