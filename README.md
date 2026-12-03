# CD Player

A music player for Windows that behaves like a real CD player. Insert one album, press Play, and listen the way you would with a disc.

![CD Player screenshot](screenshot.jpg)

## Features

- **One album at a time.** Open an album folder, like inserting a disc.
- **No track list and no seek bar.** You can't click straight to track 7 or drag through a song. Use Previous and Next.
- **CD-style display.** Shows the track number (for example 03/12) and the elapsed time on an LCD panel.
- **Spinning disc** that shows the album cover. The cover comes from an image in the folder (cover, folder, front, album or art) or from the art embedded in the tracks (FLAC and MP3).
- **Stops when the album ends.** It never jumps to another album.
- **Keyboard shortcuts.** Works with the mouse or the keyboard.

## Download

Go to the [Releases](../../releases) page and download:

- **CD Player Setup x.x.x.exe**: installer (recommended)
- **CD Player x.x.x.exe**: portable version, no installation

### "Windows protected your PC"

The app is not code-signed, so Windows SmartScreen may show a warning the first time. Click **More info**, then **Run anyway**. The full source code is in this repository.

## Controls

| Key | Action |
|---|---|
| E | Open an album folder |
| Space | Play / pause |
| Right arrow | Next track |
| Left arrow | Previous track |
| S | Stop |

Tracks play in filename order, so numbered files (01, 02, 03...) work best.

## Audio quality

FLAC and other lossless files are decoded without any loss. Audio goes through the normal Windows mixer (shared mode), so playback is not strictly bit-perfect. For 16-bit/44.1 kHz files, set your Windows output format to **16 bit, 44100 Hz (CD Quality)** to avoid resampling. If you need exclusive-mode output, use a player such as foobar2000.

## Build from source

You need [Node.js](https://nodejs.org) (LTS).

```
npm install
npm start        # run the app
npm run dist     # build the installer and portable .exe into dist/
```

## License

[MIT](LICENSE)
