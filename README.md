# Pit Scorekeeper

An installable, offline-capable Android-friendly web app for keeping score in classic Pit.

## Included
- Add/remove players
- Select which of the seven commodities are in play
- Enable/disable Bull and Bear independently
- Set separate Bull and Bear penalties (default 20 each)
- Set the winning target (default 200)
- Record normal corners, Bull Corners (8 commodity cards + Bull), and Double Bull Corners (9 commodity cards + Bull)
- Automatic winner points and non-winner Bull/Bear penalties
- Scores may go below zero
- Round history, undo, CSV export
- Saves game data locally on the device

## Install on Android
This is a Progressive Web App (PWA), not a Play Store APK. It must be served over HTTPS to enable installation and offline caching.

1. Upload the contents of this folder to a static HTTPS host, such as GitHub Pages or Netlify.
2. Open the resulting HTTPS address in Chrome on Android.
3. Open Chrome's menu and choose **Install app** or **Add to Home screen**.
4. Launch Pit Scorekeeper from your home screen. It will work offline after the first successful load.

## Scoring assumptions implemented
- Normal corner: winner gets the commodity's listed value.
- Bull Corner: winner must be the Bull holder and gets the normal commodity value.
- Double Bull Corner: winner must be the Bull holder and gets double the commodity value.
- Other players holding the Bull and/or Bear receive their respective configurable deductions.
- The winner cannot be the Bear holder.
- If a player holds both special cards when another player wins, both deductions apply.
- The winning player's own Bull is not penalised.
- The app records the Bull and Bear holders per round.

Game data is stored in browser local storage on the device. Clearing browser/app data will erase saved scores, so use CSV export for a backup.
