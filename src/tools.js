// Daftar semua alat. Tambah alat baru cukup di sini.
export const groups = [
  { id: 'va', label: { id: 'Video & Audio', en: 'Video & Audio' }, tools: [
    { id: 'video', name: 'Video Compressor', accept: 'video/*', type: 'media' },
    { id: 'mp3', name: 'MP3 Compressor', accept: '.mp3', type: 'media' },
    { id: 'wav', name: 'WAV Compressor', accept: '.wav', type: 'media' } ] },
  { id: 'img', label: { id: 'Gambar', en: 'Image' }, tools: [
    { id: 'image', name: 'Image Compressor', accept: '.jpg,.jpeg,.png,.webp,.bmp', type: 'image' },
    { id: 'jpeg', name: 'JPEG Compressor', accept: '.jpg,.jpeg', type: 'image' },
    { id: 'png', name: 'PNG Compressor', accept: '.png', type: 'image' } ] },
  { id: 'doc', label: { id: 'PDF & Dokumen', en: 'PDF & Documents' }, tools: [
    { id: 'pdf', name: 'PDF Compressor', accept: '.pdf', type: 'pdf' },
    { id: 'document', name: 'Document Compressor', accept: '.docx,.xlsx,.pptx', type: 'document' } ] },
  { id: 'gif', label: { id: 'GIF', en: 'GIF' }, tools: [
    { id: 'gifc', name: 'GIF Compressor', accept: '.gif', type: 'media' } ] },
];
export const tools = groups.flatMap((g) => g.tools);
