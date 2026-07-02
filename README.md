# PulseFit Music

PulseFit Music is a mobile app prototype that combines workout tracking with a music-player experience. The core idea is simple: a song can become the timeline for a training session. Playback progress drives workout phases, set logging, rest timing, and an end-of-workout recap.

This repository is a personal vibe-coding / product-prototyping project built with Expo and React Native.

## Highlights

- Music-first workout flow: discovery, player, training, records, and profile tabs.
- Local demo audio playback with pause, progress, and song switching.
- Workout plans for strength, cardio, recovery, and core sessions.
- Set logging with weight, reps, RPE, volume, estimated 1RM, notes, and completion state.
- A Spotify-Wrapped-style workout recap card after training.
- Animated 2.5D replay figure built with React Native SVG and Animated.
- Apple Music integration planning and token-server prototype.
- Open music provider exploration for free streaming prototypes.

## Product Direction

The app started from the question: what if workout records felt as engaging as a music player? Instead of separating music and training, PulseFit treats each song as a structure for exercise:

- intro: warm up
- verse: steady work
- chorus: high effort
- bridge: rest or technique focus
- outro: cooldown and recap

The current version focuses on proving the interaction model, not building a commercial music catalog.

## Tech Stack

- Expo SDK 54
- React Native
- expo-audio
- react-native-svg
- React Native Animated
- Node.js prototype server for Apple Music developer token experiments

## Run Locally

Install dependencies:

```powershell
npm.cmd install
```

Start Expo on LAN:

```powershell
npx.cmd expo start -c --lan
```

If the phone cannot connect, use the same Wi-Fi or phone hotspot for both computer and iPhone. Some campus networks block device-to-device LAN traffic.

## Repository Structure

```text
App.js                         Main React Native prototype
assets/                        Local demo WAV tracks
apple-music-token-server/      Apple Music developer-token service prototype
docs/                          Product and integration notes
```

## Current Status

This is a working prototype for portfolio and learning purposes. It supports local demo playback and workout recording. Commercial music playback is intentionally not shipped because real platforms require official SDK/API authorization and copyright compliance.

## Why This Project Matters

This project demonstrates end-to-end product thinking:

- identifying a user motivation problem in fitness apps
- designing an interaction model around music-driven training
- building a mobile prototype on a real device
- handling audio playback, workout state, and UI iteration
- evaluating platform constraints such as Apple Music and open music APIs
- turning user feedback into rapid UI and logic improvements

## Roadmap

- Improve the replay figure animation quality.
- Add shareable workout recap images.
- Add better workout-history charts.
- Add custom song-to-workout mapping.
- Replace local demo audio with an officially authorized music provider.
- Explore Lottie or Rive for more realistic motion design.

## Notes

This project is for personal research, prototyping, and portfolio use. It does not include copyrighted commercial music files.
