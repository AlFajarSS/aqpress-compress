import * as pdfjs from 'pdfjs-dist';
import worker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { PDFDocument } from 'pdf-lib';

pdfjs.GlobalWorkerOptions.workerSrc = worker;

export async function compressPdf(file, q, _tool, progress) {
  const task = pdfjs.getDocument({ data: await file.arrayBuffer() });
  const src = await task.promise;
  const out = await PDFDocument.create();
  for (let i = 1; i <= src.numPages; i++) {
    const page = await src.getPage(i);
    const size = page.getViewport({ scale: 1 });
    const viewport = page.getViewport({ scale: 1 + q / 100 });
    const canvas = Object.assign(document.createElement('canvas'), { width: viewport.width, height: viewport.height });
    await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
    const jpg = await out.embedJpg(canvas.toDataURL('image/jpeg', q / 100));
    out.addPage([size.width, size.height]).drawImage(jpg, { x: 0, y: 0, width: size.width, height: size.height });
    progress(i / src.numPages);
  }
  await task.destroy();
  return { blob: new Blob([await out.save()], { type: 'application/pdf' }), ext: 'pdf' };
}
