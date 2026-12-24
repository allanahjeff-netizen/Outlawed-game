# Outlawed

A social deduction game for 4 to 10 players, set in 89 places for the browser: tasks, bluffing, chat, live voice and voting.

## Run it on a computer
1. Install Node.js 18 or newer.
2. In this folder run `npm install`, then `npm start`.
3. Open http://localhost:3000. Voice needs `localhost` or an https address.

## Put it online for free
1. Make a free GitHub account and a new repository. Choose "Add file", then "Upload files", and upload every file in this folder.
2. Make a free Render account, choose New, then Web Service, and connect that repository.
3. Build command: `npm install`. Start command: `npm start`. Instance type: Free.
4. Open the https address Render gives you and share it with your friends.

A free server goes to sleep when nobody uses it, so the first visit can take about a minute. A restart ends games in progress, but lobby scores are kept in the players' browsers. Run one instance only.

## Voice on strict networks
Voice goes directly between players. Some mobile and office networks block that. To fix it, get a TURN server and set this environment variable:

    ICE_SERVERS=[{"urls":"turn:your.server:3478","username":"name","credential":"secret"}]

## Change the game
- **Places:** `themes.js` holds every place: rooms, props, crime, secret words and hints. Copy a block to add one. Instructions are at the top of the file.
- **Pictures:** `scene.js` holds the props, colour palettes and room drawing.
- **Characters:** `avatar.js` draws the Rascals. Add a head, hat, outfit and so on to its list and it appears in the editor.
- **Rules:** `PICKS` (tasks per round), `SPEED`, `SIGHT` and `this.time` (seconds per phase; `talk` is seconds per hint, `vote` is discussion and voting together) are in `engine.js`.
- **Arcade games, sounds and music:** `games.js`. `n` is the score needed to finish a game.
- **Events:** `EVENTS` and `happen()` in `engine.js`.
- **Points:** `PTS` in `engine.js`. Innocent players score for each vote for an imposter, imposters for each round survived, and the Joker for being voted out. Scores are paid and shown only when the game is over.
- **Lobby leaderboards:** each player's browser keeps a copy of the lobby (scores and words already seen). Whoever hosts next types or taps the same lobby name and the scores carry on. The server announces restored scores in chat, because a host could edit their own copy.
- **Word packs:** 5 to 60 words, written by the host in the lobby and kept in the host's browser.
- **Joker:** an option for 7 or more players (`JOKER` in `engine.js`).

## Backend
- `server.js` runs rooms, voice signalling, limits and pages. `store.js` saves to Postgres. `owner.js` and `admin.js` are the owner's page at `/owner`.
- **Environment variables:** `OWNER_KEY` (12 or more characters) opens `/owner`. `DATABASE_URL` is any Postgres address, for example a free Neon project; tables are created by themselves. Optional: `TIME_ZONE` (default `Africa/Lagos`) and `ICE_SERVERS`.
- Without `DATABASE_URL` the game still works and scores stay in the players' browsers.
- Never put either value in this repository.
- The scores in the database always win over a copy sent by a browser. A browser's copy is used only the first time a lobby is saved.
