import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';

const CDN = 'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/esm';

export async function compressMedia(file, q, tool, progress) {
  // Instance baru tiap proses, lalu dimatikan agar memori (dan file) ikut hilang.
  const ff = new FFmpeg();
  ff.on('progress', (e) => progress(Math.min(1, e.progress)));
  try {
    await ff.load({
      coreURL: await toBlobURL(`${CDN}/ffmpeg-core.js`, 'text/javascript'),
      wasmURL: await toBlobURL(`${CDN}/ffmpeg-core.wasm`, 'application/wasm'),
    });
    const input = 'in.' + file.name.split('.').pop();
    const kbps = `${Math.round(32 + q * 1.7)}k`;
    const colors = Math.round(32 + q * 2.3);
    const [ext, mime, args] = {
      video: ['mp4', 'video/mp4', ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', String(Math.round(40 - q / 5)), '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '96k']],
      mp3: ['mp3', 'audio/mpeg', ['-b:a', kbps]],
      // WAV tetap WAV: diperkecil lewat sample rate.
      wav: ['wav', 'audio/wav', ['-ar', q > 70 ? '32000' : q > 40 ? '22050' : '16000', '-c:a', 'pcm_s16le']],
      gifc: ['gif', 'image/gif', ['-vf', `split[a][b];[a]palettegen=max_colors=${colors}[p];[b][p]paletteuse`]],
    }[tool];
    await ff.writeFile(input, await fetchFile(file));
    if (await ff.exec(['-i', input, ...args, `out.${ext}`])) throw new Error('ffmpeg');
    return { blob: new Blob([await ff.readFile(`out.${ext}`)], { type: mime }), ext };
  } finally {
    ff.terminate();
  }
}
