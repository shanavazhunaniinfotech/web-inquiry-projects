# Ten Past Nine: Roblox starter

Open `TenPastNine.rbxlx` in Roblox Studio and press Play. The town, the story, choices, trust, clues, four endings and saving are inside.

To test saving, publish the place, then turn on Game Settings > Security > Enable Studio Access to API Services.

| File | What it does |
|---|---|
| `src/shared/Story.luau` | People, scenes, lines and choices (generated from `../story.js`) |
| `src/shared/StoryEngine.luau` | Rules for choices, trust and endings |
| `src/server/Main.server.luau` | Runs and saves each player's story |
| `src/client/Main.client.luau` | People, light, talking and buttons on screen |
| `src/workspace/Town.model.json` | The town as Parts (generated from `../town.js`) |

After changing `story.js` or `town.js`:

    node tools/generate.mjs
    luau tools/test.luau
    rojo build -o TenPastNine.rbxlx

Check in Studio before showing anyone: walking around town, talking to each person, the lights-out scene, phone screen size, two players at once, leaving and coming back.
