import UPNG from 'upng-js';

export async function compressImage(file, q, tool) {
  const bmp = await createImageBitmap(file);
  const canvas = Object.assign(document.createElement('canvas'), { width: bmp.width, height: bmp.height });
  const ctx = canvas.getContext('2d');
  ctx.drawImage(bmp, 0, 0);
  bmp.close();
  if (tool === 'png') {
    const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const colors = q >= 90 ? 0 : Math.max(16, Math.round((q / 100) * 256));
    return { blob: new Blob([UPNG.encode([data.buffer], width, height, colors)], { type: 'image/png' }), ext: 'png' };
  }
  const type = tool === 'jpeg' ? 'image/jpeg' : 'image/webp';
  const blob = await new Promise((r) => canvas.toBlob(r, type, q / 100));
  return { blob, ext: blob.type.split('/')[1].replace('jpeg', 'jpg') };
}
