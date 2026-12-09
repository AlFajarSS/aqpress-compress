import JSZip from 'jszip';
import { compressImage } from './image.js';

// DOCX/XLSX/PPTX adalah ZIP: kompres gambar JPEG di dalamnya, lalu bungkus ulang.
export async function compressDocument(file, q, _tool, progress) {
  const zip = await JSZip.loadAsync(file);
  for (const entry of zip.file(/media\/.*\.jpe?g$/i)) {
    const original = await entry.async('blob');
    const { blob } = await compressImage(original, q, 'jpeg');
    if (blob.size < original.size) zip.file(entry.name, blob);
  }
  const blob = await zip.generateAsync(
    { type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 9 }, mimeType: file.type },
    (m) => progress(m.percent / 100),
  );
  return { blob, ext: file.name.split('.').pop() };
}
