# Sudoku for Bubu 🎁

A little Sudoku game made as a gift. It runs on iPhone, iPad and Mac. You install it once from the browser, and after that it works completely offline.

## Features
- **Endless puzzles.** A new one is generated for every game, and each has exactly one solution.
- **4 difficulty levels:** Easy, Medium, Hard and Expert.
- **Offline.** After the first visit, it works with no internet.
- **Saves your progress.** Close it any time and carry on later.
- **High scores.** The 🏆 button shows the top 10 best times for each level, plus how many puzzles have been solved. They're kept on the device and work offline.
- **Welcome card on every launch**, including when coming back after 10+ minutes away.
- **Smart hints that teach.** Hint never fills in a number. It finds the simplest logical next step and explains it in 3 taps: a nudge, the reasoning with cells highlighted, then the answer. Techniques run from Full house and Hidden singles up to Pointing pairs, Naked/Hidden pairs, Naked triples and X-Wing.
- **📘 Techniques guide**, with tips and techniques for each difficulty level.
- Notes (pencil marks), Undo, Erase, a timer with pause, and mistake highlighting.
- Light and dark mode follow the device setting.
- Mac keyboard shortcuts: `1`–`9` enter a number, arrow keys move, `Backspace` erases, `N` toggles notes, `H` gives a hint (press again for more), `⌘Z` undoes, `Space` pauses.

## Installing it

**iPhone / iPad**
1. Open the link in **Safari**.
2. Tap the **Share** button, then **Add to Home Screen**.
3. Open it from the new icon. It runs full screen, like an app, and works offline.

**Mac** (macOS Sonoma or later)
1. Open the link in **Safari**.
2. Choose **File → Add to Dock**.

## Personalizing
At the top of the `<script>` section in `index.html`, edit the `GIFT` block to change the name, the welcome message and the "solved" messages.
If you change any file after publishing, bump `CACHE` in `sw.js` (e.g. `v1` → `v2`) so installed copies pick up the update.

## Hosting
It's a static site with no build step, so GitHub Pages works:
repo **Settings → Pages → Deploy from branch → `main` / root**.
