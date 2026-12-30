# Knot

A private visual whiteboard for one person. This repository holds only the app's code, never any boards.

- Static files, no build step. Served by GitHub Pages.
- Sign-in is Google; boards and pictures live in the owner's Firebase project (Firestore).
- `firestore.rules` lets one Google account in. `OWNER_EMAIL` is a placeholder: the real address is set in the Firebase console and never committed.
- `config.js` holds Firebase's public settings. They identify the project and do not grant access.
- `js/app.js` is the board itself; `js/cloud.js` is its storage; `js/main.js` signs in first.
- `vendor/firebase.js` is the official Firebase JavaScript SDK, bundled so the page loads no outside scripts.
- Change `VERSION` in `sw.js` with every release.

Never commit boards, backups, email addresses, passwords or service account keys.
