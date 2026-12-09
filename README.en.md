# AQPress
[Bahasa Indonesia](README.md)

Open source website that compresses Video, MP3, WAV, Images, JPEG, PNG, PDF, Documents (DOCX/XLSX/PPTX) and GIF. Everything runs in the browser, with no server.

## Run
Requires Node.js 20 or newer.

    npm install
    npm run dev       # development
    npm run build     # production files in dist/

Upload `dist/` to Netlify, Vercel, Cloudflare Pages or any static host.

## Structure
    index.html          page
    src/main.js         interface logic
    src/tools.js        tool list
    src/i18n.js         Indonesian & English text
    src/style.css       styling
    src/compressors/    one engine per file type

## Privacy
Files live only in browser memory and are cleared after download or when the page closes. The downloaded copy on your device is not deleted.

## Limitations
- Large videos may be slow or fail because of browser memory limits.
- The video/audio engine loads from the jsDelivr CDN, so it needs internet.
- PDF pages become images: text is not selectable and links are lost.
- Documents without JPEG images usually shrink only a little.
- WAV is reduced by lowering the sample rate.

## Turning it into an app
Wrap `dist/` with Tauri (desktop) or Capacitor (Android/iOS).

## License
## License

AGPL-3.0-or-later (see [LICENSE](LICENSE)). Copyright (C) 2026 AlFajarSS. Uses FFmpeg.wasm: https://github.com/ffmpegwasm/ffmpeg.wasm
