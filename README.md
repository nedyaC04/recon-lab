<p align="center"><img src="docs/banner.svg" alt="Recon Lab" width="100%"></p>

<p align="center">
A browser app for GAN smart cubes. It times solves over Web Bluetooth, reconstructs each one automatically, and learns from your corrections.<br>
No backend, no account. Your data stays in your browser.<br><br>
<a href="https://nedyac04.github.io/recon-lab/"><b>Open Recon Lab</b></a>
</p>

<p align="center"><img src="docs/solve.webp" alt="The solve page with timer, scramble and reconstruction" width="92%"></p>

## Reconstructions you can fix

Each solve is split into cross, F2L pairs, OLL and PLL, with time, move count and TPS per stage. Click any move to see the cube right after it, edit the text, and submit. The app reviews what you changed and adjusts.

<table>
<tr>
<td width="50%"><img src="docs/recon.webp" alt="Reconstruction editor with replay"></td>
<td width="50%"><img src="docs/replay.gif" alt="Animated replay exported as a GIF"></td>
</tr>
<tr>
<td align="center"><sub>Editor with replay and sharing buttons</sub></td>
<td align="center"><sub>Replay exported as a GIF</sub></td>
</tr>
</table>

Copy a recon as a Discord message with full stats, or as plain text.

## Training drills

Short sequences with known moves teach each part of the decoder on its own: rotations, wide moves, slices, double turns, F2L and last layer.

<p align="center"><img src="docs/train.webp" alt="The training drills page" width="92%"></p>

## Themes

Pick a preset or change any colour, including the cube stickers.

<p align="center"><img src="docs/midnight.webp" alt="The Midnight theme" width="92%"></p>

## Also included

- Scramble follow-along and a live gyro-driven cube
- Last layer and F2L algorithm recognition, plus your own algorithms
- Optional webcam colour detection to help work out orientation
- Stats, rolling averages and stage averages
- Backup export and import

## Requirements

- Chrome, Edge or Opera on a computer or Android for Bluetooth. Other browsers can still run demo solves and replay.
- HTTPS or `localhost` for Bluetooth and the camera.
- Access to `cdn.jsdelivr.net` ([gan-web-bluetooth](https://github.com/afedotov/gan-web-bluetooth) 3.0.2) and Google Fonts.

## Usage

1. Choose Connect cube, then run Gyro setup once in Settings. Use Reset gyro with white on top and green in front.
2. Match the scramble, solve, then correct the recon or mark it perfect.
3. Use the Train page for short drills. Rotation and wide-move drills need gyro data.

## Notes

The recon engine reads the gyro continuously, not just at each turn: it finds when the cube was rotated, tells a wide move (rotates with the turn) from a separate rotation (happens between turns), and picks the best gyro delay for each solve. Tuning and training from your corrections adapt it to your cube and style.

Accuracy depends on your cube, gyro calibration and solving consistency. Development numbers came from a simulator, not real cubes, so check each recon. Last layer grip changes are the weakest part, and the camera reads colours only.

Everything is stored per browser and per address. Settings has Export backup, Copy diagnostics (counts and settings only) and Delete all data. The screenshots above were taken from a demo solve in a headless browser.
