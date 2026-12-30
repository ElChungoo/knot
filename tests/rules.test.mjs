import test, { after } from 'node:test'; import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const req = createRequire(process.env.TOOLS + '/x.js');
const { initializeTestEnvironment, assertFails, assertSucceeds } = req('@firebase/rules-unit-testing');
const { doc, getDoc, setDoc, deleteDoc, collection, getDocs } = req('firebase/firestore');
const ME = 'owner@example.com', google = { sign_in_provider: 'google.com' };
const env = await initializeTestEnvironment({ projectId: 'demo-rules', firestore: { host: '127.0.0.1', port: 8080,
  rules: readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8').replace('OWNER_EMAIL', ME) } });
after(() => env.cleanup());
const as = (uid, t = {}) => env.authenticatedContext(uid, { email: ME, email_verified: true, firebase: google, ...t }).firestore();
const rec = { k: 'el', v: { id: 'x' } }, pic = { type: 'image/png', data: 'AAAA' }, me = as('me');
await env.withSecurityRulesDisabled(async c => { await setDoc(doc(c.firestore(), 'users/me/records/e-x'), rec); });
test('owner can use it', async () => {
  await assertSucceeds(getDocs(collection(me, 'users/me/records')));
  await assertSucceeds(setDoc(doc(me, 'users/me/records/e-y'), rec)); await assertSucceeds(deleteDoc(doc(me, 'users/me/records/e-y')));
  await assertSucceeds(setDoc(doc(me, 'users/me/pictures/p'), pic));
});
test('nothing else can be written', async () => {
  await assertFails(setDoc(doc(me, 'users/me/records/e-z'), { ...rec, extra: 1 }));
  await assertFails(setDoc(doc(me, 'users/me/pictures/q'), { type: 'text/html', data: 'AAAA' }));
  await assertFails(setDoc(doc(me, 'other/x'), rec));
});
const strangers = { 'signed out': env.unauthenticatedContext().firestore(), 'another Google account': as('you', { email: 'you@example.com' }),
  'another account using the owner id': as('me', { email: 'you@example.com' }), 'unverified email': as('me', { email_verified: false }),
  'password sign-in': as('me', { firebase: { sign_in_provider: 'password' } }) };
for (const [who, db] of Object.entries(strangers)) test(who + ' is refused', async () => {
  await assertFails(getDoc(doc(db, 'users/me/records/e-x'))); await assertFails(setDoc(doc(db, 'users/me/records/e-w'), rec)); await assertFails(getDoc(doc(db, 'users/me/pictures/p')));
});
