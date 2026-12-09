# Recon Lab

Connect a GAN smart cube in Chrome or Edge, time solves and get automatic CFOP reconstructions that learn from your corrections and drills. A single static page: no server, no account, all data stays in the browser (IndexedDB).

## Host it on GitHub Pages
1. Create a new public repository (for example `recon-lab`).
2. Upload `index.html`, `404.html` and `.nojekyll` to the repository root (Add file, Upload files).
3. Open Settings, Pages. Under Build and deployment choose Deploy from a branch, branch `main`, folder `/ (root)`, then Save.
4. After a minute the site is live at `https://YOUR-NAME.github.io/recon-lab/`.
5. To update, upload a new `index.html` over the old one. Visitors may need a hard refresh (Ctrl+Shift+R).

## Needs
- Chrome, Edge or Opera on a computer or Android for Bluetooth. Safari, Firefox and iPhone browsers cannot connect to a cube.
- HTTPS, which GitHub Pages provides, for Bluetooth and the camera.
- Internet access for the cube driver (`gan-web-bluetooth@3.0.2` from cdn.jsdelivr.net) and fonts (Google Fonts).

## For testers
1. Connect the cube, run Gyro setup once (Settings), then Set grip with white on top and green in front.
2. Solve with the scramble guide. Correct recons on the Solve page and press Submit correction or Recon is perfect.
3. Try the drills on the Train page.
4. Settings, Copy diagnostics, to send a report. It holds counts and settings only, no solves.
5. Export backup to send the data file.

Data is per browser and per web address, so a new address starts empty. Use Export backup and Import to move it.
