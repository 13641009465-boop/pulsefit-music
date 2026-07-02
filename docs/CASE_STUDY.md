# PulseFit Music Case Study

## 1. Problem

Many people use music during workouts, but most fitness apps treat music as something outside the training flow. At the same time, music-player apps rarely help users record sets, reps, rest time, and training progress.

PulseFit Music explores a combined experience: music is not just background audio. It becomes the structure and emotional driver of the workout.

## 2. Product Hypothesis

If a workout can be attached to a favorite song, users may feel more motivated to start and finish a session. A completed session can also become a replayable memory, similar to Spotify Wrapped.

The MVP success metric is: a user can finish one training session driven by one song and save a meaningful record.

## 3. Core User Flow

1. Choose a song or demo track.
2. Start a matched workout plan.
3. Follow song-progress-based training phases.
4. Record sets, weight, reps, RPE, and notes.
5. Finish the workout and view an animated recap.

## 4. Main Iterations

### Static Concept

The first version was a static mobile mockup inspired by a music app interface. It defined the main tabs, player card, workout card, and record page.

### Expo Prototype

The project moved into Expo so it could be tested directly on iPhone with Expo Go. Early setup issues included Node.js installation, PowerShell execution policy, Expo Go SDK mismatch, and LAN connection problems.

### Local Audio Playback

The app added local WAV demo tracks so the player could actually play music, update progress, pause, and switch tracks without relying on paid music APIs.

### Workout Tracking

The workout module evolved from a simple checklist into a more complete training logger with:

- weight
- reps
- RPE
- notes
- volume
- estimated 1RM
- completed sets
- training templates

### Music Provider Research

Several music-provider paths were evaluated:

- Apple Music: official and high quality, but needs Apple Developer Program and native integration.
- NetEase / QQ / Kugou / Migu: mainstream Chinese catalogs, but official playback authorization is limited or commercial.
- Jamendo / Internet Archive: open and legal, but weak for mainstream Chinese music discovery.
- Local demo audio: best MVP fallback for proving interaction logic.

### Workout Replay

A workout recap card was added to turn training data into a shareable memory:

- workout theme
- duration
- completed sets
- total volume
- BPM
- most intense phase
- animated 2.5D motion figure

The first figure was too abstract, so the motion system moved toward SVG-based body poses for clearer anatomy.

## 5. Design Principles

- The first screen should feel like an actual app, not a landing page.
- Fitness logging should stay practical and fast.
- Music controls and training controls should not fight for attention.
- The recap should feel polished enough to be shared.
- Copyright-sensitive features should remain clearly separated from the prototype core.

## 6. Technical Decisions

Expo and React Native were chosen for fast iPhone testing. `expo-audio` handles prototype playback, while `react-native-svg` supports the animated replay figure without requiring heavy 3D or native dependencies.

The music layer is designed around provider abstraction:

- LocalMusicProvider
- AppleMusicProvider placeholder
- OpenMusicProvider exploration

This keeps workout logic independent from the audio source.

## 7. Lessons Learned

- Music copyright is the biggest product constraint, not the UI.
- Expo Go is excellent for prototypes but has limits when native SDKs are required.
- Campus networks can block LAN preview, while phone hotspot usually works better.
- A useful portfolio project should document decisions, not only code.
- Small UI details, such as text encoding and body pose, strongly affect perceived quality.

## 8. Next Steps

- Replace the bench-press figure with a more realistic Lottie/Rive animation or refined SVG skeleton.
- Add a share-image export for the recap card.
- Add a proper workout-history data model.
- Add manual song-section editing.
- Integrate an official music provider when authorization is available.
