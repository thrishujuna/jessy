# Your Birthday Surprise Website

A mobile-friendly, animated birthday mini-website. It runs locally and can be hosted free with GitHub Pages.

## Quick start
1. Extract the ZIP.
2. Open `index.html` in Chrome or Edge. No installation is required.
3. Personalize the `CONFIG` object at the top of `script.js`:
   - `hisName`
   - `letter`
   - `finalMessage`
4. Add photos:
   - Put your pictures in the `photos` folder.
   - Name them `photo1.jpg`, `photo2.jpg`, `photo3.jpg`.
   - If your pictures are PNG, change the matching image filenames in `index.html`.
5. Add a song:
   - Put an MP3 you have permission to use in `music`.
   - Name it `birthday-song.mp3`.
   - The visitor must press Play; it will not autoplay.

## Publish free with GitHub Pages
1. Sign in at https://github.com/ and create a new **public** repository, e.g. `birthday-surprise`.
2. Upload the contents of this folder (not the outer ZIP).
3. In the repository, open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish and copy the website URL.
7. Test the link on a phone before sending it.

GitHub Pages links are public: anyone with the link can view the card. Do not add private information you would not want shared.

## Notes
- The site is static and does not need a server, paid API, or account to run locally.
- The final button downloads a PNG greeting card.
- The photo gallery uses local files. Upload the photos with the site when publishing.
- A public hosting URL can remain available while the repository and hosting account remain active; it is not an unconditional permanent guarantee.
