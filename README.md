# Recon Lab

A browser app for GAN smart cubes. It times solves over Web Bluetooth and reconstructs each one automatically, including rotations, wide moves and slices. You correct the reconstruction, and the app adjusts its settings from those corrections.

It is a single static page. There is no backend and no account. All data is stored in the browser's IndexedDB.

## Features

- Solve timer with scramble follow-along and live cube view driven by the gyro
- CFOP reconstruction with per-stage time, move count and TPS
- Editor for fixing a reconstruction, with a review of what changed
- Last layer and F2L algorithm recognition, plus your own algorithm list
- Optional webcam colour detection to help work out cube orientation
- Training drills that teach each part of the decoder separately: rotations, wide moves, slices, double turns, F2L and last layer
- Stats, rolling averages and stage averages
- Copy a reconstruction as a Discord message or plain text, or export the replay as a GIF
- Colour themes
- Backup export and import as JSON

## Requirements

- Chrome, Edge or Opera on a computer or Android. Other browsers have no Web Bluetooth, though demo solves and replay still work.
- A secure context (HTTPS or `localhost`) for Bluetooth and the camera.
- Network access to `cdn.jsdelivr.net` for the cube driver ([gan-web-bluetooth](https://github.com/afedotov/gan-web-bluetooth) 3.0.2) and to Google Fonts.

## Getting started

1. Open the page and choose Connect cube. Twist a face first so the cube is awake. Some cubes ask for a MAC address.
2. In Settings, run Gyro setup once. Use Set grip with white on top and green in front whenever the on-screen cube is turned wrong.
3. Match the scramble shown on the Solve page, then solve. The recon appears afterwards.
4. Fix any mistakes and press Submit correction, or Recon is perfect if it was right.

The Train page has short drills with known move sequences. Rotation and wide-move drills need gyro data.

## Accuracy

Accuracy depends on the cube, the gyro calibration and how consistent your solving is. The development numbers came from a simulator, not from real cubes or cameras, so treat the recon as a draft to check. The perfect-recon rate on the Solve page counts only solves you have reviewed.

## Data and privacy

Solves, drill reps, learned settings and theme stay in your browser. Nothing is uploaded. The video from the camera is processed on the page and is not stored. Data is kept per browser and per web address, so a new address starts empty. Use Export backup and Import to move it. Settings has a Copy diagnostics button that produces a report with counts and settings but no solves, and a Delete all data button.

## Hosting

Live site: https://nedyac04.github.io/recon-lab/

The site is the files in this repository, served by GitHub Pages from the root of `main`. Any static host works. Visitors may need a hard refresh after an update.

## Known limitations

- Rotations made without gyro data are guessed from the moves and are less reliable.
- The webcam detection only reads colours. It does not track turns.
- Last layer grip changes are the weakest part of the decoder.
- A cube that reports no gyro data gets reconstructions without rotation information.
