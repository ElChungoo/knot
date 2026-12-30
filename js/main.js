// Signs the owner in, then opens the board. Nothing of the app is shown or run before that.
import * as F from '../vendor/firebase.js';
import * as config from '../config.js';
import { finishSignIn, startSignIn } from './auth.js';
import { connect, forgetPictures } from './cloud.js';

const $ = id => document.getElementById(id);
const el = (tag, props, ...kids) => { const x = Object.assign(document.createElement(tag), props); x.append(...kids); return x; };
const show = (...kids) => $('screen')?.replaceChildren(...kids);
const say = (text, bad) => el('p', { textContent: text, className: bad ? 'bad' : '' });
const button = (textContent, onclick) => el('button', { type: 'button', textContent, onclick });
let opened = null, leaving = false;

// never run inside another website's page
if (window.top !== window.self) { document.body.replaceChildren(); throw new Error('framed'); }

function open() {
  document.body.prepend($('knot').content);
  $('lock').remove(); $('lockCss').remove(); $('appCss').media = 'all';
  document.body.append(el('script', { src: 'js/app.js' }));
}

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(console.error);

if (!config.firebase.apiKey) {
  show(say('Knot is online. Its database is not connected yet.'));
} else {
  const app = F.initializeApp(config.firebase);
  const auth = F.initializeAuth(app, { persistence: F.indexedDBLocalPersistence });
  const db = F.initializeFirestore(app, { localCache: F.persistentLocalCache({ tabManager: F.persistentMultipleTabManager() }) });
  if (config.emulator) { F.connectAuthEmulator(auth, config.emulator.auth, { disableWarnings: true }); F.connectFirestoreEmulator(db, config.emulator.host, config.emulator.port); }

  // signing out also removes the copy of the boards and pictures kept on this device
  const signOut = async () => {
    if (opened && !navigator.onLine && !confirm('You are offline. Changes not yet synced will be lost. Sign out anyway?')) return;
    if (opened && navigator.onLine) await Promise.race([F.waitForPendingWrites(db), new Promise(r => setTimeout(r, 5000))]);
    leaving = true; // the reload waits until the device's copy is gone
    await F.signOut(auth);
    await F.terminate(db); await F.clearIndexedDbPersistence(db).catch(console.error); await forgetPictures();
    localStorage.removeItem('knot.v1');
    location.reload();
  };
  const signInScreen = message => show(say('This Knot belongs to one person. Sign in with the Google account it was set up for.'),
    ...(message ? [say(message, true)] : []), button('Sign in with Google', () => startSignIn(config.googleClientId)));

  let problem = '';
  try { await finishSignIn(auth); }
  catch (e) { console.error(e); problem = 'Sign-in did not finish. Try again.'; }

  F.onAuthStateChanged(auth, async user => {
    if (leaving) return;
    if (opened) { if (user?.uid !== opened) location.reload(); return; }
    if (!user) return signInScreen(problem);
    try {
      // the database itself decides who may come in; offline, the device's own copy is used
      await F.getDoc(F.doc(db, 'users', user.uid, 'records', 'b-root'));
    } catch (e) {
      if (e.code === 'permission-denied') return show(say('This is not your Knot. The database refused ' + user.email + '.', true), button('Use another account', signOut));
      if (e.code !== 'unavailable') return show(say('Something went wrong: ' + (e.code || e.message), true), button('Try again', () => location.reload()));
    }
    opened = user.uid;
    const cloud = connect(db, user.uid, { status: (t, bad) => window.status_?.(t, bad) });
    window.claude = cloud.claude; window.knotPicture = cloud.url;
    await navigator.storage?.persist?.().catch(() => {});
    open();
    const out = document.getElementById('signOut'); out.hidden = false; out.onclick = signOut;
    cloud.url('silk');
  });
}
