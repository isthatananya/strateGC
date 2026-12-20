# strateGC

**Strategy + group chat.**

A historical group chat with one outsider, one kick and three winners. Play with two or three humans in separate browsers. A solo practice round is also available.

[Game rules](#play-a-round) · [Run from a terminal](#run-from-a-terminal) · [Mobile preview](docs/mobile.png) · [Product requirements](docs/PRD.md) · [Historical sources](docs/History.md)

![Discover historical group chats and choose a side in strateGC](docs/desktop.png)

## Explore the feed

**25 events · 52 group chats · 31 BCE to 1992.** Open a side to practice. Choose **Play together** to start a private match from one of the event's perspectives. Every side gets its own group, cast, messages, vote and outcome.

- Browse **Discover** or open **Timeline** for chronological order. Search by name, date, place or side. Open a portrait to see the historical figure's scenes.
- Follow topics to prioritize them in **For you**. Use **Following** to narrow the list. Bookmarks, recent chats and the last 200 results stay on your device.
- Use **I’m in** to show interest in playing for 24 hours. Friends on the same server see the total. Tap again to withdraw. Use **Share** to copy an event link or send a private lobby invitation to play together.
- Choose **History** to compare the dated scenes and their sources. The conversations are fictional. The [reading guide](docs/History.md) includes 74 distinct links and may reveal later events.

The **Indian history** filter includes 12 events from Khanwa through the 1971 war. **World War II** includes six, with separate Nazi German and Allied perspectives in Europe. Imphal and Kohima appear in both collections. The Hiroshima and Nagasaki entries pair civilian or relief responses with government discussions.

[See the Salt March chat](docs/chat.png) · [See the mobile game](docs/chat-mobile.png)

## Start on Windows

Install Node.js 24 or later if needed. This build uses built-in Node modules, including SQLite. It needs no package installation, accounts, API keys or paid services.

| What you want | Double-click this file |
| --- | --- |
| Practice on this computer, or play using separate browser profiles on this computer | **Play on this PC.cmd** |
| Host a room for other devices on your private network | **Host on Wi-Fi.cmd** |

If you downloaded the ZIP, extract it first. Keep the launcher window open while playing. It opens your browser and prints the address. If the browser does not open, use [PC play](http://127.0.0.1:4380) or [Wi-Fi host](http://127.0.0.1:4381) as appropriate. Close the window or press Ctrl+C there to stop the server.

### Bring friends in

1. For multiple devices, start **Host on Wi-Fi.cmd** on one computer. This serves the game on all of that computer’s network interfaces. Use a trusted private network. If Windows asks, allow access on your private network only.
2. Choose **Play with friends**, pick a scene and select **Create private room**.
3. Share the **Invite link** from the lobby. A friend can also visit the address printed after “Same Wi-Fi”, choose **Play with friends → Join room** and enter the six-character code. All players must use the same server. Opening the game independently on another host creates a separate game.
4. Start with one or two friends. Each person needs a different browser profile or device. Two normal tabs in one profile share the same seat. On a single computer, two browsers or a regular window and a private window work.
5. Keep the same address and browser profile if you reload. Mobile users can open their role by tapping the lock beside the timer. Tap any bubble to reply or react. The room title opens the cast and historical notes.

A loopback address such as 127.0.0.1 only works on the host. On a machine with multiple network adapters, the auto-detected address may belong to another adapter. In that case, use the host’s Wi-Fi IPv4 address with port 4381 and join using the code. Some guest Wi-Fi networks isolate devices.

## Play a round

Every match has four profiles. The outsider is a real player speaking as themselves under a borrowed name. The other human players get historical figures and private objectives. Scripted bots fill the empty seats. Fictional composites can be cover profiles or bots. In the three-human Telegraph Desk, both real historical figures must be insiders. Players who know the cast can use that clue.

Discussion lasts two minutes. After at least one human message, all humans can request an early vote. A vote request does not select a target. Every profile, including each bot, can vote and be kicked. Cast one secret ballot against another profile within 30 seconds. A missed vote counts as an abstention. A tie gets a 20-second runoff among the leaders. A second tie goes to a fair draw among those still tied.

**Whoever is kicked loses. The other three win, even if one is the outsider.** The reveal shows the roles and totals. Individual votes stay private. The first person to choose **Play again** creates a rematch lobby. Wait for everyone who wants to return before starting.

Practice opens directly in chat. It has no discussion timer. Call a vote any time after your first message, or use six messages to trigger one automatically.

Tap any character’s portrait to see the full profile picture. See [portrait credits](Portraits.md) for collection links, attributions and illustrative images. The interface uses the bundled [Inter typeface](Inter-LICENSE.txt).

### Short demo

- In **Triple Alliance**, send “hie guys new here wassup”, then “india”, then “chill have a cup of tea ☕”. Watch who takes the joke and who keeps pressing for a commitment.
- Tap the bookmark beside a message to see the historical context. Try a modern reference, like “I’ll send it from my iPhone”, and see who calls it out.
- Select **Vote → Call vote**, pick a profile and lock your choice. If the vote ties, vote again. Open the reveal and save a PNG receipt. The preview lets you hide your own text.
- For a multiplayer demonstration, switch to **The Nawab’s Council**. Challenge Mir Jafar’s answer, request a vote from each human browser, and compare results.

## Run from a terminal

Run these commands from the folder containing package.json.

```sh
node server/start.mjs
node --test test/*.test.mjs
```

The first command runs the local server at [127.0.0.1 on port 4173](http://127.0.0.1:4173). Run tests in a separate terminal. Equivalent npm scripts are `npm start`, `npm test` and `npm run check`. The app serves its own static files and API directly. There is no compilation or bundling step.

Copy .env.example to .env and use `node --env-file=.env server/start.mjs` for custom settings. HOST defaults to 127.0.0.1 and PORT to 4173. Set HOST to 0.0.0.0 for a network host. ROOM_DB accepts a writable SQLite filename. The Windows launchers set their own ports and separate databases.

### Deployment and retention

Use one Node process and a persistent writable volume for the database. If hosting behind an HTTPS reverse proxy, preserve the original Host header including any nonstandard port, set X-Forwarded-Proto, and forward both the site and /api to that process. Deploy only the game directory. Keep the database out of the public folder. This release is intended for small private groups. It has no public matchmaking or content moderation service.

The server stores room messages, assignments, session identifiers and votes in SQLite so refreshes and restarts can recover the match. Rooms become inaccessible after 24 hours of inactivity and are pruned periodically. Local history controls clear saved game links and drafts in the current browser. They do not delete a shared room for other players. Screenshots can include other players’ messages. The receipt is rendered in the browser.

### Implementation and checks

- **server/game.mjs** owns role assignment, deadlines, action validation, voting, tie resolution and per-player views.
- **server/scenes.mjs**, **server/content/** and **server/collections.mjs** hold the cast, fictional opening exchanges, historical references, dialogue patterns and suggestions. Bots use public evidence to weight votes. They can miss unexpected wording or repeat a prompt. There is no live language-model integration.
- **server/start.mjs** serves the client, handles anonymous sessions and persists matches. Multiplayer clients refresh state about once a second. The server advances elapsed deadlines on access.
- **public/** contains the responsive feed and chat, archival profile pictures, original illustrations, voting dialogs and receipt renderer.
- **test/** covers the game, all 52 chats, cross-room isolation, HTTP session boundaries, event discovery, assets and server interest counts.

The server saves an event ID, anonymous session identifier and time for each active interest signal. It returns only aggregate counts and your own choices. Counts refresh about every 20 seconds while the feed is visible. Signals expire after 24 hours and are pruned periodically. Clearing local history does not withdraw them.

All 26 automated tests passed on Node.js 24.21.0. Chromium checks included two- and three-human matches in independent browser contexts, a runoff, a bot loss, reconnecting after a locked vote, rematches, draft restoration, quoted replies, reactions and PNG downloads. Layouts were checked at 320 × 650, 390 × 844, 1366 × 768 and 1440 × 900. Physical phones, separate Wi-Fi devices, native sharing and public deployment were not tested.
