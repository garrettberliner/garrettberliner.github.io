# Photo wall (currently turned off)

The homepage photo wall is commented out in `index.html` (search for "PHOTO WALL").

To turn it back on:
1. Drop photos in this folder. Any format from your phone works (JPG, PNG, or iPhone HEIC); resize them for the web first.
2. In `index.html`, remove the `<!--` and `-->` lines around the "PHOTO WALL" section and the "PHOTO VIEWER" dialog.
3. Replace each `<div class="wall-slot">` placeholder with a photo, using the existing `<button class="wall-item">` as the pattern.
