# Recon Lab

A browser app for GAN smart cubes. It times solves over Web Bluetooth and reconstructs each one automatically, then learns from your corrections. It is a single static page with no backend or account. Data stays in your browser.

Live site: https://nedyac04.github.io/recon-lab/

## Features

- Timer with scramble follow-along and a live gyro-driven cube
- CFOP reconstructions with rotations, wide moves and slices, plus per-stage stats
- Editor for correcting a recon, with a review of what changed
- Last layer and F2L algorithm recognition, plus your own algorithms
- Optional webcam colour detection to help work out orientation
- Training drills that teach each part of the decoder separately
- Share a recon as a Discord message or plain text, or export the replay as a GIF
- Themes, and backup export and import

## Requirements

- Chrome, Edge or Opera on a computer or Android for Bluetooth. Other browsers can still run demo solves and replay.
- HTTPS or `localhost` for Bluetooth and the camera.
- Access to `cdn.jsdelivr.net` ([gan-web-bluetooth](https://github.com/afedotov/gan-web-bluetooth) 3.0.2) and Google Fonts.

## Usage

1. Choose Connect cube, then run Gyro setup once in Settings. Use Set grip with white on top and green in front.
2. Match the scramble, solve, then correct the recon or mark it perfect.
3. Use the Train page for short drills. Rotation and wide-move drills need gyro data.

## Notes

Accuracy depends on your cube, gyro calibration and solving consistency. Development numbers came from a simulator, not real cubes, so check each recon. Last layer grip changes are the weakest part, and the camera reads colours only.

Everything is stored per browser and per address. Settings has Export backup, Copy diagnostics (counts and settings only) and Delete all data.

## Hosting

Served by GitHub Pages from the root of `main`. Any static host works.
