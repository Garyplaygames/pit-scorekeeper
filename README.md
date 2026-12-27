
# Pit Scorekeeper

A simple, mobile-friendly scorekeeper for the classic **Pit** trading card game.

Pit Scorekeeper makes it easy to manage players, record winning rounds, calculate scores and keep track of game results. It is designed to be used alongside a physical Pit card game. It does not deal cards or validate trades.

**Play online:** [Open Pit Scorekeeper](https://garyplaygames.github.io/pit-scorekeeper/)

---

## Features

- Set up games for 2 to 7 players.
- Choose which commodities are included in each game.
- Automatically calculate scores and penalties.
- Support for Bull, Bear, Bull Corner and Double Bull Corner.
- Customisable winning target and Bull/Bear penalties.
- Live leaderboard and round-by-round scoring.
- Undo the most recently recorded round.
- Automatic game completion when a player reaches the target.
- Victory announcement when a game is won.
- Archive completed games and review previous results.
- Export results as CSV, print or save as PDF, and download a ranking image.
- Installable Progressive Web App (PWA) for supported devices.

## Getting started

1. Open [Pit Scorekeeper](https://garyplaygames.github.io/pit-scorekeeper/).
2. Select **Game setup to begin**.
3. Add your players.
4. Choose the commodities for your game.
5. Review the game settings and winning target.
6. Start the game.

Once the game has started, use the **New round** section to record each round's result.

Your leaderboard and scores will update as rounds are recorded.

## Game setup

### Players

- Minimum players: 2.
- Maximum players: 7.
- Player names are displayed alphabetically in selection lists.

### Commodities

The standard app commodity set contains seven commodities:

| Commodity | Value |
|---|---:|
| Wheat | 100 |
| Barley | 85 |
| Corn | 75 |
| Rye | 70 |
| Oats | 60 |
| Hay | 50 |
| Flax | 40 |

When playing with fewer than seven players, the host must remove the appropriate number of commodities before starting.

For example:

- 7 players: use all 7 commodities.
- 6 players: remove 1 commodity.
- 5 players: remove 2 commodities.
- 4 players: remove 3 commodities.
- 3 players: remove 4 commodities.
- 2 players: remove 5 commodities.

The host can choose which commodities to remove, allowing the group to customise the commodity set for their game.

The app checks that the selected commodity set matches the number of players.

Commodity names and point values can also be customised during setup.

## Winning target

The app defaults to **250 points**, which is the short-game option in the supplied Pit rulebook.

The winning target can be changed during game setup.

| Game type | Winning target |
|---|---:|
| Short game | 250 points |
| Standard game | 500 points |

The first player to reach or exceed the winning target wins the game.

## Scoring and special cards

### Commodity values

The winning player receives the value of the commodity they collect.

### Bull

The Bull is an optional special card.

When enabled, a player holding the Bull can receive a penalty when another player wins the round.

The default Bull penalty is 20 points.

### Bear

The Bear is an optional special card.

A player holding the Bear cannot win the round. When another player wins, the Bear holder receives the configured penalty.

The default Bear penalty is 20 points.

### Bull and Bear penalties

Bull and Bear penalties can be enabled or disabled independently during setup, and their penalty values can be customised.

If one player holds both the Bull and Bear when another player wins, both penalties apply.

### Bull Corner

A Bull Corner occurs when the winning player collects all eight commodity cards and the Bull.

The player receives the normal value of the commodity collected. This is not a double-value bonus.

### Double Bull Corner

A Double Bull Corner occurs when the winning player collects all nine commodity cards and the Bull.

The player receives double the value of the commodity collected.

### Negative scores

Players can receive penalties that take their total below zero. Negative scores are permitted and are included in the leaderboard and exported results.

## Recording a round

1. Open **New round**.
2. Select the winning player.
3. Select the winning commodity.
4. Select how the market was cornered.
5. Record any applicable Bull or Bear holders.
6. Review the round information.
7. Save the round.

The app validates the round information before allowing it to be saved.

Once saved, the leaderboard and round history update automatically.

Only one player can win a round. The app records scores and results, but it does not deal cards or check the physical cards held by players. Those checks remain the responsibility of the players.

## Completing a game

When a player reaches or exceeds the winning target, the game is marked as complete and a victory announcement displays the winner and their final score.

You can then review the final leaderboard and export the results.

A completed game cannot accept additional rounds unless you start a new game or undo the winning round.

## Game history and archives

Completed games can be archived so that previous results are not lost when starting another game.

The history section allows you to:

- Review rounds from the current game.
- Undo the most recently recorded round.
- Expand archived games to see their results.
- Review archived round-by-round scoring.
- Export individual games and their round-by-round results.

Archived games are retained separately from the active game and are available for review. Archived games are read-only.

## Starting another game

After completing a game, you can choose to:

- **Start a new game:** Keep the existing players and game settings.
- **Change players/setup:** Return to setup to change the players, commodities or settings.

When starting another game, the previous game is archived so its results can be reviewed later.

The app asks for confirmation before archiving and starting another game. Cancelling leaves the current game and its results unchanged.

## Exporting results

Pit Scorekeeper provides several ways to keep or share game results:

- **Ranking image:** Download an image showing the final leaderboard and round-by-round scores.
- **Print / PDF:** Print the results or save them as a PDF.
- **CSV:** Export scores and results for use in spreadsheet applications.

These export options are available for the current game and archived games.

Negative scores are highlighted in the ranking image.

## Installing the app

Pit Scorekeeper is a Progressive Web App (PWA). On supported browsers and devices, you can install it so it is available from your home screen or desktop.

### Android

1. Open the app in Chrome.
2. Open the browser menu.
3. Select **Install app** or **Add to Home screen**, depending on the browser.
4. Follow the installation prompts.

### Windows

1. Open the app in Microsoft Edge or another supported browser.
2. Look for the install option in the browser's address bar or menu.
3. Select **Install** and follow the prompts.

The installed app provides a convenient app-style experience without needing to navigate to the website each time.

## Data and privacy

Game information is stored locally in the browser on the device being used.

This means:

- Your game data is not automatically synchronised between devices.
- Clearing the browser's site data may remove locally stored games and history.
- Installing or opening the app on another device does not automatically transfer your existing results.

Consider exporting important results if you want to keep a separate copy.

## Official rules and app customisations

Pit Scorekeeper is intended to support the physical Pit card game, not replace its rulebook.

The app includes a dedicated **Rules** page with further information.

It is important to distinguish between the published game rules and the app's default settings:

| Item | App configuration |
|---|---|
| Default winning target | 250 points |
| Standard-game target | 500 points |
| Default Bull penalty | 20 points |
| Default Bear penalty | 20 points |
| Default commodities | 7 |
| Maximum players | 7 |
| Minimum players | 2 |

These are the app's default settings. The winning target and special-card penalties can be customised during setup.

The app's commodity values and optional scoring settings should not be confused with a claim that every configuration is identical to every published edition of Pit.

For the original published rules, see the [Deluxe Pit rulebook (PDF)](https://winning-moves.com/images/Deluxe_Pit_Rules.pdf).

## Project information

**Project:** Pit Scorekeeper  
**Repository:** [GitHub](https://github.com/Garyplaygames/pit-scorekeeper)  
**Live application:** [garyplaygames.github.io/pit-scorekeeper](https://garyplaygames.github.io/pit-scorekeeper/)

### Version

Current version: **2.4.0**

### Version history

- **2.4.0:** Improved the victory announcement and restart confirmation, made export controls consistent across the app, and added GitHub feedback and project links.
- **2.3.0:** Introduced a first-launch welcome screen, improved access to game setup and clearer negative-score highlighting in ranking exports.
- **2.2.1:** Bug fixes and improvements to game setup and scoring.
- **2.2.0:** Game flow, scoring and interface improvements.

---

Made for friends, family and anyone who enjoys a good game of Pit.
