# Apple Music Integration Notes

Current app behavior:

- Local WAV playback remains the stable fallback.
- The Music tab exposes Apple Music status, search-result shape, and fallback selection.
- Without Apple Developer credentials, Apple Music results are simulated and mapped to local demo tracks.

Next implementation phase when Apple Developer access is ready:

1. Generate a MusicKit key in Apple Developer.
2. Run `apple-music-token-server` with the key values in `.env`.
3. Replace `appleMusicSetup.developerConfigured` with `true` and point `tokenEndpoint` to a reachable URL.
4. Move from Expo Go to an Expo Development Build for native Apple Music playback.
5. Replace mock search with Apple Music catalog search and wire native playback state into the existing provider flow.

Fallback rule:

If Apple Music auth, subscription, or playback fails, keep using `LocalMusicProvider` so training logs remain usable.
