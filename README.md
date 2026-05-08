# sp4r0ww.online

Personal website with live Spotify, Steam, Discord, and Git activity widgets, built with vanilla HTML/CSS/JS and deployed on Cloudflare Pages.

## Features

- **Spotify widget** — shows currently playing track with live progress bar, or last played if nothing is on. Auto-refreshes every 7.5 seconds, with an extra fetch when the track ends.
- **Steam widget** — shows currently playing game or 3 most recently played games with playtime stats and store links. Refreshes every 30 seconds.
- **Git activity widget** — shows contribution graphs for both GitHub and GitLab for the last 28 days with hover tooltips.
- **Discord widget** — shows a featured Discord server with online member count and avatars.
- **Project progress card** — static card showing current project name, stage, and completion percentage.
- **Currently Reading card** — static card with book cover, author, synopsis, and reading progress.
- **Library page** — separate page with books, projects, games, and Discord servers, filterable by category.
- **Notes & Reviews system** — attach notes or reviews to any item (note / review / nreview / both types), shown as expandable sections with image expand animation.
- **Liberty widget** — glitch animation cycling "freedom" in 47 languages with a Gadsden flag background.
- **Time-based backgrounds** — background image and accent color change based on the user's local time (morning / day / evening / night).
- **Magnetic card effect** — cards subtly attract toward the cursor on hover.
- **Skeleton loading** — all dynamic widgets show animated placeholders while loading.
- **Serverless backend** — Cloudflare Pages Functions handle all API calls, keeping credentials off the client.
- **Responsive** — works on desktop and mobile.

## Stack

- HTML / CSS / JavaScript (no frameworks)
- Cloudflare Pages + Pages Functions (serverless)
- Spotify Web API
- Steam Web API
- GitHub GraphQL API
- GitLab REST API
- Discord Widget API

## Self-hosting

### 1. Clone

```bash
git clone https://gitlab.com/sp4r0ww/sp4r0ww.online
cd sp4r0ww.online
```

### 2. Get API credentials

**Spotify:**
1. Go to [developer.spotify.com](https://developer.spotify.com/dashboard) and create an app
2. Get `Client ID` and `Client Secret`
3. Get a refresh token — use [spotify-refresh-token-generator](https://github.com/limhenry/spotify-refresh-token-generator) or similar

**Steam:**
1. Get an API key at [steamcommunity.com/dev/apikey](https://steamcommunity.com/dev/apikey)
2. Find your 64-bit SteamID at [steamid.io](https://steamid.io)

**GitHub:**
1. Go to [github.com/settings/tokens](https://github.com/settings/tokens) and generate a classic token
2. Scope: `read:user`

**GitLab:**
1. Go to [gitlab.com/-/user_settings/personal_access_tokens](https://gitlab.com/-/user_settings/personal_access_tokens)
2. Scope: `read_api`

**Discord:**
1. Enable the Widget in your server settings under **Widget** tab
2. Copy the Server ID

### 3. Deploy to Cloudflare Pages

```bash
npx wrangler pages deploy . --project-name=your-project-name
```

Then add environment variables in your Cloudflare Pages dashboard under **Settings → Environment Variables**:

| Variable | Description |
|---|---|
| `SPOTIFY_CLIENT_ID` | Spotify app client ID |
| `SPOTIFY_CLIENT_SECRET` | Spotify app client secret |
| `SPOTIFY_REFRESH_TOKEN` | Spotify refresh token |
| `STEAM_API_KEY` | Steam Web API key |
| `STEAM_ID` | Your 64-bit SteamID |
| `GITHUB_TOKEN` | GitHub personal access token |
| `GITHUB_USERNAME` | Your GitHub username |
| `GITLAB_TOKEN` | GitLab personal access token |
| `GITLAB_USERNAME` | Your GitLab username |

Redeploy after adding variables.

### Project structure

```
├── functions/
│   └── api/
│       ├── spotify.js              # Spotify API endpoint
│       ├── steam.js                # Steam API endpoint
│       ├── steam-library.js        # Steam API second endpoint for the library page
│       ├── commits.js              # GitHub + GitLab activity endpoint
│       └── discord.js              # Discord widget endpoint
├── assets/
│   ├── avatar.jpg
│   ├── bg_m.jpg                    # Morning background
│   ├── bg_d.jpg                    # Day background
│   ├── bg_e.jpg                    # Evening background
│   ├── bg_n.jpg                    # Night background
│   └── favicon.ico
├── library/
│   ├── index.html                  # Library page
│   ├── library.js                  # Library renderer
│   └── library.css                 # Library styles
├── liberty/
│   ├── liberty.html
│   ├── liberty.js
│   ├── liberty.css
│   └── gadsden.svg
├── index.html
├── script.js
├── background.js
├── effects.js                      # Magnetic card effect
├── widgets.js                      # Static widget renderers
├── data.js                         # Static content data (books, projects, discord)
├── notes.js                        # Notes and reviews for all items
├── parallax.js                     # Parallax effect(disabled)
└── style.css
```

## License

Apache License 2.0