# Romantic Birthday Surprise Website ❤️

A complete, production-ready, responsive, colourful and romantic birthday surprise website built for December 15, 2026.

## Features Included
1. **Landing Page**: Full-screen welcome with wife's name, countdown timer to December 15, 2026, floating hearts, and "Open Your Surprise" button.
2. **Love Letter**: Animated envelope that opens when clicked, letter slide-out, and typing animation for a romantic birthday message.
3. **Photo Gallery (Dual Mode)**:
   - **Mode A (Local preview)**: Add photos from your computer, drag-and-drop support, preview immediately, remove photos, edit captions, responsive grid, and full-screen lightbox navigation with heart decorations.
   - **Mode B (Permanent website gallery)**: Add photos to `Photos/` folder and configure them in `photos.js`.
4. **Love Story Timeline**: Vertical timeline with dates, photo cards, captions, and animated connecting lines (fully editable).
5. **Birthday Cake**: 3D CSS cake with animated candles, flickering flames, clickable candles to blow them out, confetti, heart explosions, and birthday music trigger.
6. **Special Message & Final Surprise**: Romantic full-screen messages with animated hearts and final surprise reveal.
7. **Background Music Player**: Play/pause button, volume control, music indicator, and support for custom MP3 files.
8. **Centralized Configuration**: All personal info (wife's name, birthday date, messages, milestones, photos) is centralized in `photos.js`.

---

## Project Structure
```
birthday-surprise/
│
├── index.html
├── style.css
├── script.js
├── photos.js
├── README.md
│
├── Photos/                    # ← YOUR PHOTOS GO HERE
│   ├── photo1.jpg
│   ├── photo2.jpg
│   ├── photo3.jpg
│   ├── photo4.jpg
│   ├── photo5.jpg
│   ├── photo6.jpg
│   └── birthday-music.mp3     # ← YOUR MUSIC FILE GOES HERE
│
└── assets/                    # (legacy - still works if you prefer)
    ├── photos/
    │   └── (alternative location)
    └── music/
        └── (alternative location)
```

---

## How to Add Your Photos

### Option 1: Permanent Photos (Recommended)
1. Place your photo files in the **`Photos/`** folder:
   ```
   D:\Claude\Birthday website\Photos\
   ```
2. Rename your photos to match the filenames in `photos.js`:
   - `photo1.jpg` - The Day We Met
   - `photo2.jpg` - Our First Special Date
   - `photo3.jpg` - Our Wedding Day
   - `photo4.jpg` - Wonderful Moments Together
   - `photo5.jpg` - Family Memories
   - `photo6.jpg` - Happy Birthday My Love!
3. Edit `photos.js` if you want different filenames or captions.

### Option 2: Temporary Upload (Browser)
- Click **"Add Photos"** button on the website
- Or drag & drop photos directly onto the gallery
- These are temporary and won't persist after page reload

### Option 3: Add to Timeline
The timeline automatically uses the same photos from `photos.js`. Edit the `timeline` array in `photos.js` to change dates, titles, descriptions, or images.

---

## How to Add Background Music

1. Place your romantic MP3 file in the **`Photos/`** folder:
   ```
   D:\Claude\Birthday website\Photos\birthday-music.mp3
   ```
2. Or update the `musicUrl` in `photos.js` if using a different filename/location.

---

## Instructions to Run Locally
1. Download or clone this repository.
2. Open `index.html` directly in any modern web browser (Chrome, Firefox, Safari, Edge).
3. **For music to work**: Use a local server (browsers block audio from file:// protocol):
   ```bash
   cd "D:\Claude\Birthday website"
   python3 -m http.server 8000
   # Then open http://localhost:8000
   ```
   Or use VS Code "Live Server" extension.

---

## Step-by-Step GitHub Pages Deployment
1. Create a new public repository on GitHub (e.g., `birthday-surprise`).
2. Initialize git in your project folder and push the files:
   ```bash
   git init
   git add .
   git commit -m "Initial romantic birthday website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/birthday-surprise.git
   git push -u origin main
   ```
3. Go to your GitHub repository settings → **Pages**.
4. Under **Build and deployment**, select **Source** as `Deploy from a branch` and choose `main` branch (root `/`), then click **Save**.
5. Within 1-2 minutes, your website will be live at:
   `https://YOUR_USERNAME.github.io/birthday-surprise/`

**Note for GitHub Pages**: Place all photos and music in the `Photos/` folder and commit them to the repository. The `photos.js` paths use `Photos/filename.jpg` which works perfectly on GitHub Pages.

---

## Personalization (Edit `photos.js`)
All personal info is centralized in `photos.js`:
- `wifeName` - Her name
- `birthdayDate` - "2026-12-15T00:00:00"
- `letterMessage` - Romantic birthday letter (supports `\n` for newlines)
- `photos` array - Permanent photo gallery (url, caption)
- `timeline` array - Love story milestones (date, title, description, image)
- `musicUrl` - Path to MP3 file (e.g., "Photos/birthday-music.mp3")
- `finalMessage` - Final surprise message
- `signatureName` - Your signature

---

## Fixed Issues (Latest Update)
- ✅ **Music Player**: Unified play/pause between nav button and bottom player
- ✅ **Smooth Navigation**: Sections transition smoothly without scroll jumps
- ✅ **Photos Folder**: Now uses `D:\Claude\Birthday website\Photos\` directly
- ✅ **Responsive Design**: Works on mobile, tablet, desktop
- ✅ **No Console Errors**: Clean browser console

## Wedding Day Spotlight Album

The five photographs in `Photos/Main Photos/` are highlighted in a dedicated wedding album inside the Memories section. They are exported as optimized, correctly oriented WebP images into `Photos/Main Photos/web/` so the GitHub Pages site does not need to download the original 25–35 MB photographs.

Features:
- Large cinematic wedding cover image.
- Horizontal, touch-friendly wedding photo filmstrip with snap scrolling.
- Previous/next scroll controls.
- Individual photo viewer with previous/next navigation and Escape-key close.
- Responsive layout for phones, tablets and desktops.

Keep the `Photos/Main Photos/web/` folder and its five WebP files when uploading the project to GitHub. The original JPG files are also retained in `Photos/Main Photos/`.


## Complete photo library
- All 52 original photographs from `Photos/` and `Photos/Main Photos/` are preserved in their original formats.
- All 52 photographs are configured in the Memories gallery using browser-friendly WebP copies in `Photos/Optimized/`.
- HEIC originals are preserved; WebP copies are used for browser compatibility.
- The wedding spotlight uses the exact five original photographs from `Photos/Main Photos/`, with optimized display copies in `Photos/Main Photos/web/`.


## GitHub-ready compact photo package
This package contains browser-optimized copies of all 52 exact photographs from the original Photos folder. The full-resolution originals are available in the separate Complete-All-Photos backup ZIP.
