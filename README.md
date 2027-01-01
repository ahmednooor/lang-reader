# Lang Reader

Read a passage in a language you want to learn. The app splits it into that language's words, and a tap on any word shows its literal meaning, its meaning in the passage, and an example. A full translation sits under the passage.

The site is [langreader.site](https://langreader.site).

The interface, the meanings, and the translation follow the language you pick at the bottom of the screen. There are 25 choices. The passage itself keeps its own writing direction, so an Arabic passage stays right to left even when the interface is English.

Readings come from Gemini. Add your own API key in Settings. It stays on the device, along with your language, theme, and saved passages. Deleting saved passages leaves the key, the language, and the theme in place.

## What you can do

- Add or edit a passage from the buttons at the bottom.
- Tap a word for its literal meaning, its contextual meaning, an example in your interface language, and that same example in the passage language.
- Reset clears the passage on screen. It does not delete saved passages.
- Open the list at the top left to return to a saved passage, delete one, or delete all of them. Deleting all asks first.
- In Settings, choose System, Light, or Dark. System is the default. The choice is remembered.

## Develop

```bash
npm install
npm run web
```

`npm start` opens the Expo dev server. `npm run ios` and `npm run android` build and run a development client. The passage and settings sheets use a native module that Expo Go does not include, so the phone and simulator builds need that development client. The browser build does not.

```bash
npm run test:e2e
```

Playwright runs the web app in Chromium. `npm run test:e2e:watch` opens the Playwright UI.

Publishing the site exports a static web build and pushes it to GitHub Pages:

```bash
npm run deploy
```

## Layout

```
src/app/           routes
src/screens/       home and saved passages
src/sheets/        passage and settings sheets
src/components/    language picker, word card, and shared controls
src/lib/           Gemini, the passage cache, theme, and storage
src/localization/  the 25 interface languages
src/config/        app config
e2e/               Playwright tests
```
