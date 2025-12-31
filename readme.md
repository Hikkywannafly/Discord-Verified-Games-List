# Discord Detectable Games Fetcher

A simple Node.js script to fetch the internal list of "detectable applications"
(games) from Discord's API and save them to a JSON file.

## Files

- `get-discord-games.js`: The script to fetch the data.
- `detectable-games.json`: The output file containing the list of games
  (snapshot included).

## Usage

1. **Get your Discord Token**:
   - Open Discord in your browser -> F12 (DevTools) -> Network tab.
   - Filter by `XHR`, click a request, and copy the `authorization` header.

2. **Run the script**:
   ```bash
   # Linux/Mac/Git Bash
   export DISCORD_TOKEN="your_token_here"
   node get-discord-games.js

   # Windows (CMD)
   set DISCORD_TOKEN="your_token_here"
   node get-discord-games.js
   ```

3. **Output**:
   - The verified games list will be saved to `detectable-games.json`.

> **⚠️ Security Warning**: do NOT share your user token with anyone. This script
> runs locally on your machine.
