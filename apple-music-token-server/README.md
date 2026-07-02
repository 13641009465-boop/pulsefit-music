# Apple Music Token Server

This small service generates Apple Music developer tokens. Do not put the private key in the mobile app.

## Setup

1. Create a MusicKit key in Apple Developer.
2. Copy `.env.example` to `.env`.
3. Fill `APPLE_TEAM_ID`, `APPLE_MUSIC_KEY_ID`, and `APPLE_MUSIC_PRIVATE_KEY`.
4. Run:

```powershell
npm.cmd install
npm.cmd start
```

The app expects:

```text
http://localhost:8787/apple-music/developer-token
```

For iPhone testing, deploy this service or expose it on a network URL the phone can reach.
