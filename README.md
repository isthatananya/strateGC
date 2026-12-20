<div align="center">
  <img src="public/art/logo.svg" width="72" alt="">
  <h1>strateGC</h1>
  <p><strong>Strategy + group chat</strong></p>
  <p>One outsider. Four profiles. One kick. Three winners.</p>
  <p><strong><a href="https://strategc.vercel.app/events">Play strateGC online</a></strong></p>
  <p>
    <a href="#quick-start">Quick start</a> ·
    <a href="#play-with-friends">Play with friends</a> ·
    <a href="#how-to-win">How to win</a> ·
    <a href="#missions-and-cast-cards">Missions</a> ·
    <a href="docs/History.md">Historical sources</a> ·
    <a href="docs/PRD.md">PRD</a>
  </p>
</div>

It’s 1914. Italy is still in the Triple Alliance group chat, but it has declared neutrality. Someone asks which country you represent. What do you type?

**strateGC** is a historical social deduction game for two or three friends, with a solo practice mode. One human enters as themselves behind a borrowed profile. The others play historical figures with private goals. Scripted characters fill the remaining seats.

[![The Discover feed with separate Allied and Nazi German chats for the Battle of Britain](docs/desktop.png)](docs/desktop.png)

**Light or dark?** Use the moon or sun at the top of Discover, or open the three-dot menu in a chat. **Settings → Appearance → Device** follows your system theme. Your choice stays in this browser. PNG receipts keep the same light background in either mode.

## Quick start

Open [strateGC online](https://strategc.vercel.app/events) in your browser. Choose a historical group chat for solo practice or use **Play together** to invite friends. You can play from different networks. The first visit after a quiet period may take a few seconds while the server wakes up.

### Run your own server

You need [Node.js 24 or later](https://nodejs.org/). The game uses built-in Node modules and SQLite. You can run it without installing packages, creating an account or supplying an API key.

### Windows

[Download the ZIP](https://github.com/isthatananya/strateGC/archive/refs/heads/main.zip), extract it, and double-click a launcher. Keep its window open while playing.

| To play | Open | Address on the host |
| --- | --- | --- |
| On one computer | `Play on this PC.cmd` | [localhost:4380](http://127.0.0.1:4380) |
| With friends on the same Wi-Fi | `Host on Wi-Fi.cmd` | [localhost:4381](http://127.0.0.1:4381) |

### Any platform

```sh
git clone https://github.com/isthatananya/strateGC.git
cd strateGC
npm start
```

Open [localhost:4173](http://127.0.0.1:4173). You can also run `node server/start.mjs` directly. Press Ctrl+C in the terminal to stop the server.

### Try a solo round

1. In **Discover**, search for **Triple Alliance** and open that chat. In practice, you’re always the outsider.
2. Send “hie guys new here wassup”, then “india”, then “chill have a cup of tea ☕”. Watch who presses you for an answer. Tap a message to reply or react.
3. Choose **Vote → Call vote**, select another profile and tap **Lock vote**. The reveal shows who played each role. You can save a PNG receipt and hide your own messages in the preview.

## Play with friends

1. **Open [the live game](https://strategc.vercel.app/events)** or start one local server for the group. On Windows, use the Wi-Fi launcher for separate devices on your network. For a game on one computer, use separate browsers or browser profiles. Two tabs in the same profile share one seat.
2. **Choose a perspective.** Tap **Play together** on an event card, pick a group chat and select **Create private room**. Everyone in the match joins that chat. The other side has its own cast, conversation and vote.
3. **Invite one or two friends.** In the lobby, use **Invite link** to send a prefilled code. Your friends tap **Join room** to confirm. Alternatively, share the address printed beside **Same Wi-Fi** and the six-character code. They can enter it under **Play with friends → Join room**.
4. **Start game** once everyone is seated. Joining closes when the host starts. If you disconnect, reopen the same address in the same browser profile. The clock keeps running.

**Share** on an event card copies its public history page. **I’m in** signals interest for 24 hours. To reserve a seat, join the private lobby before the host starts.

## How to win

Stay in character, look for clues that someone belongs to another era, and keep suspicion off yourself. If you’re the outsider, speak as yourself under your borrowed name and try to blend in.

**The first profile kicked out is the only loser.** Everyone else wins. If the group kicks a bot, every human wins. An outsider who survives wins too.

| Phase | Practice | Private match |
| --- | --- | --- |
| Deal | You and three scripted bots | One human outsider, one or two human insiders, bots in the remaining seats |
| Discussion | Untimed, up to six messages | Two minutes |
| Early vote | After your first message | After a human message, all humans must agree to vote early |
| Secret ballot | 30 seconds | 30 seconds |
| Tied vote | 20-second runoff | 20-second runoff |

Everyone, including bots, can vote or be kicked. You can’t vote for yourself. Missed votes count as abstentions. The profile with the most votes is out. If the lead is tied, everyone votes again from the tied profiles. If the runoff ties, the game randomly selects one of those still tied. The reveal shows totals and roles while keeping individual votes private.

### Chat moderator

The automated moderator checks for direct insults, threats and repeated spam. The first flagged message is blocked and you get a private warning. A second violation in the same round removes you immediately. **You lose and the other three profiles win.** There’s no ballot in that case. Warnings reset on a rematch.

The host has no kick button. The moderator works from English and Romanized Hinglish patterns and can miss context. Open **Chat moderator** from the chat menu to see the rules.

## Missions and cast cards

Tap **Missions** beside the pinned message. You can earn up to **80 XP** in a round decided by vote. Send at least one accepted message to qualify.

| Action | Reward |
| --- | --- |
| Join the discussion | 10 XP |
| Use **Reply** to question your assigned character. Include at least three letters and end with a question mark. | 20 XP and their cast card |
| Predict the kick before voting begins | 20 XP for a correct guess |
| Survive the vote | 30 XP |

Predictions are private. You can pick yourself and still vote for somebody else. Moderator removals award no XP or cards to anyone. Every 100 XP earns a level. Open **My profile → Cast collection** to see your characters and best streak. XP, cards and streaks stay on your device.

[![A private historical role, side missions and the Salt March chat in dark mode](docs/chat-dark.png)](docs/chat-dark.png)

## Explore the timeline

**25 events · 52 chats · 31 BCE to 1992.** Open **Timeline** to browse in date order. Search by person, place, year or side. Follow topics to personalize **For you**, bookmark an event for later, or tap a portrait to find that person’s chats.

| Collection | Perspectives to try |
| --- | --- |
| Indian history · 12 events | The Nawab’s council and the East India Company at Plassey, or the Salt March participants and British Parliament |
| World War II · 6 events | Allied and Nazi German rooms in Europe, US and Japanese accounts of Pearl Harbor, and separate relief and government perspectives for Hiroshima and Nagasaki |
| Across the world | Cleopatra and Antony or Octavian at Actium, the two sides at Waterloo, or the rival teams at the 1972 World Chess Championship |

Imphal and Kohima appear in both the Indian history and World War II collections. **History** on each card explains the setting and links to sources. All chat messages are fictional. The [reading guide](docs/History.md) covers every room and includes later outcomes.

[![The Salt March chat with a private role card and four group members](docs/chat.png)](docs/chat.png)

<details>
<summary>Mobile screenshots</summary>

<p align="center">
  <img src="docs/mobile.png" width="300" alt="Discover on mobile">
  <img src="docs/chat-mobile.png" width="300" alt="Triple Alliance group chat in dark mode">
</p>

</details>

## Hosting and privacy

The [Vercel site](https://strategc.vercel.app/events) and [original Railway site](https://strategc-production.up.railway.app/events) share the same rooms. Players on different sites can join with the same code. **Reopen the site you joined on** to reclaim your seat. Browser sessions, XP, collections and preferences stay separate on each site.

- **Local network.** Use a trusted private network. Friends need the host’s network address. On their devices, `127.0.0.1` points to their own device. If the automatic address is wrong, use the host’s Wi-Fi IPv4 address and port 4381 with the Windows Wi-Fi launcher. Some guest networks block connections between devices.
- **Configuration.** Copy [.env.example](.env.example) to `.env` and start with `node --env-file=.env server/start.mjs`. The defaults are `HOST=127.0.0.1`, `PORT=4173` and `ROOM_DB=.data/rooms.sqlite`. Set `HOST=0.0.0.0` to listen on all network interfaces. The Windows launchers use separate ports and databases.
- **On the server.** SQLite stores matches, messages, session IDs, roles and votes. Rooms expire after 24 hours of inactivity. Interest signals expire after 24 hours. Players see aggregate interest counts and their own selection.
- **In the browser.** Bookmarks, follows, recent chats, up to 200 results, progress and the IDs of rewarded rounds stay local. Clearing local history resets progress and cards. Shared matches and interest signals remain intact. Check a receipt for friends’ messages before sharing it.
- **Deployment.** The game is designed for small private groups. Run one Node process with a persistent, writable database outside `public/`. Behind an HTTPS reverse proxy, preserve the original `Host` header, set `X-Forwarded-Proto`, and route the site and `/api` to the same process.
- **Vercel.** The [routing configuration](vercel.json) serves `public/` and routes API requests through a [Vercel Function](api/gateway.js). The function forwards only the game session cookie to the Railway service and disables caching of private responses. For your own deployment, set the `service` constant to your own game server’s HTTPS origin before publishing. To update a linked Vercel project, run `vercel deploy --prod` from the repository root. Publish server changes separately on Railway.
- **Railway.** Build the root [Dockerfile](Dockerfile) with one replica. Mount a persistent volume at `/data`, set `ROOM_DB=/data/rooms.sqlite` and `PORT=8080`, and route the HTTPS domain to port 8080. Use `/` as the health check. The live service uses idle sleep. To publish an update from a linked checkout, verify the target with `railway status`, run `npm run check` and `npm test`, then run `railway up --service strategc --environment production`.

## Development

Run these checks from the repository root.

```sh
npm run check
npm test
```

The v2.3 suite includes **133 tests** covering discovery, roles, bot replies, ballots, moderation, private missions, XP, rematches, HTTP sessions, interest counts and isolation between opposite sides.

| Code | Responsibility |
| --- | --- |
| [public/](public/) | Feed, chat, voting, local preferences and PNG receipts |
| [server/game.mjs](server/game.mjs) | Private role assignments, timers, ballots and player-specific views |
| [server/moderation.mjs](server/moderation.mjs) and [server/challenges.mjs](server/challenges.mjs) | Message checks, private objectives and XP awards |
| [server/content/](server/content/), [scenes.mjs](server/scenes.mjs) and [collections.mjs](server/collections.mjs) | Historical casts, source notes, fictional dialogue and scripted replies |
| [server/start.mjs](server/start.mjs) | HTTP routes, anonymous sessions and SQLite persistence |
| [test/](test/) | Automated checks using the Node.js test runner |

Bots use authored lines and public chat evidence. They can miss unexpected wording or repeat themselves. Chat messages stay on the game server and participating clients. No language-model service is connected.

[Product requirements](docs/PRD.md) · [Historical reading guide](docs/History.md) · [Portrait credits](Portraits.md) · [Inter font license](Inter-LICENSE.txt)
