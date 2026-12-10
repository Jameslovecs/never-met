# Release verification

## Automated

Run `npm test` on Node 20 or newer. Six checks cover all three story graphs:

- Every reachable branch ends in exactly four sections without cycles.
- Each story has exactly two distinct reachable endings.
- Invalid or forged saved paths are trimmed to the last valid node.

Run `node --check dist/app.js` to validate application syntax.

## Original release browser checks

Checked the original release in the Codex in-app browser (titles below use their English equivalents):

- Home page renders original vector artwork and all three story cards.
- Open the weather story; navigate to the decision; choose the listening branch; finish at “Here Tomorrow, Too”.
- Write and save a sample note, favorite the story, reload: note, favorite, progress, and ending count persist.
- Return to the choice and take the umbrella branch: finish at “A Place Behind the Door”; ending count increases to 2/2.
- Open the bookshelf: read story, favorite count, and private note are present.
- Export the note: a UTF-8 text file downloads successfully.
- Render the reader at 390 × 844 and switch to day mode: text and controls remain readable.

## Original release production verification

- Public HTTPS endpoint returned HTTP 200 without cookies or authentication.
- Public GitHub repository created under Jameslovecs with setup documentation.
- Category filter verified against the deployed site.
- Letter story completed through “Two Eggs”; next-story navigation opened the memory story.
- Memory story completed through “Nice to Meet You”.
- Browser developer console reported no error entries during those checks.

## English edition checks

- All authored website text, accessibility labels, stories, metadata, and source documentation scanned for remaining Chinese characters: none found. User-authored notes are preserved as written.
- Six story graph tests and JavaScript syntax checks passed.
- English category filtering and the letter story’s “Sent” ending verified in-browser.
- English note saved, shown on the bookshelf, and exported as `never-met-reading-notes.txt`.
- Existing reading progress, favorites, endings, and notes from the original edition remained available.
- English About/privacy dialog checked, plus home, cards, and bookshelf at a 390-pixel viewport.
- No browser console errors observed during these checks.

## Paper design checks (December 9, 2026)

- Desktop and 390-pixel mobile layouts visually checked in Chrome; the mobile document width matches the viewport without horizontal overflow.
- Original story graph tests and application syntax checks passed; stories and node IDs are unchanged.
- Saved a story from the list, completed the memory story through “A Note in Her Pocket”, wrote a note, and reloaded: bookmark, ending, note, and night-mode choice persisted.
- Bookshelf and Saved filter display the story and note correctly; the bookshelf returns to the light paper theme even when night reading is enabled.
- Browser console had no errors during these checks.
- Robot artwork and icon replaced with original still-life drawings and a typographic mark. Homepage and share metadata use the quieter journal presentation; the fictional AI premise remains in the stories and About text.

## Repeatable release checklist

1. Open the site in a fresh browser profile. All stories should start unread.
2. Try each category filter; only matching cards should appear.
3. Read each story to both endings; verify the counter reaches 2/2 without duplicates after reload.
4. Navigate back and forward within a story; refresh a middle section to check resume.
5. Save and unsave a favorite, then check bookshelf filters and empty states.
6. Add a note including `<script>alert(1)</script>`; bookshelf should display literal text, never execute it.
7. Export notes and open the text file; verify punctuation and non-ASCII characters are intact.
8. Test font size, theme, keyboard focus, About dialog open/close, and Escape.
9. Visit an invalid story hash; verify a recovery link is shown.
10. Test narrow and wide screens. Inspect developer console for errors.
11. Open the production URL without authentication; read a story from the published origin.

Only checks actually performed are claimed above; the checklist also documents future release coverage. No cross-browser compatibility certification is implied.
