# Open Music Provider

This app uses Internet Archive as the first free full-track streaming provider. It does not require users to download or import audio files.

## Behavior

- Search queries call Internet Archive Advanced Search.
- Metadata API is used to find MP3/M4A/Ogg files.
- Playable files are passed to `expo-audio` as `{ uri: streamUrl }`.
- If search or streaming fails, the app falls back to local demo WAV files.
- Jamendo is reserved for a future `client_id` based provider.

## Test Queries

- `electronic workout`
- `rock training`
- `ambient recovery`

## Notes

Internet Archive content varies in quality and metadata completeness. For a polished product, add curation, caching, and explicit license display.

## Online fallback

When exact search returns no playable files, the app shows curated SoundHelix full-track MP3 URLs so the user can still test complete online playback without importing local files.
