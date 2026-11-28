<img src="icon128.png" width="64" align="right">

# TabChalk

Draw on top of any browser tab. Made for live lectures: share a single tab (e.g. a YouTube video) and annotate it. Because the drawing lives inside the page, it shows up in tab sharing, unlike OS-level annotation tools.

No dependencies, no build step, no data leaves the page.

## Install

1. Download or clone this repo.
2. Open `chrome://extensions`, enable **Developer mode**.
3. Click **Load unpacked** and select the folder.
4. Reload any tabs that were already open.

## Keys

| Key | Action |
|---|---|
| `Alt+Shift+D` | Toggle draw mode |
| `1`–`5` | Color: red, yellow, green, blue, white |
| `Z` | Undo last stroke |
| `C` | Clear all |
| `Esc` | Exit draw mode |

Outside draw mode the drawings stay on screen and the page works normally. The pen pointer is drawn in the page, so viewers see it too. Works in fullscreen.

**Known limitation:** drawings are pinned to screen pixels, so they drift from the video when you resize or enter fullscreen. Press `C` and redraw.

---

**TR:** Canlı derste paylaşılan sekmenin (ör. YouTube) üstüne çizim yapmak için Chrome eklentisi. Çizim sayfanın içinde olduğu için sekme paylaşımında görünür. Kurulum ve tuşlar yukarıda.

## License

MIT
