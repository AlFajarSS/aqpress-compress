import './style.css';
import { groups, tools } from './tools.js';
import { text } from './i18n.js';

const $ = (id) => document.getElementById(id);
const loaders = {
  image: async () => (await import('./compressors/image.js')).compressImage,
  media: async () => (await import('./compressors/media.js')).compressMedia,
  pdf: async () => (await import('./compressors/pdf.js')).compressPdf,
  document: async () => (await import('./compressors/document.js')).compressDocument,
};
let lang = 'id', tool = tools[0], file = null, url = null, busy = false, message = '';

const size = (n) => (n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(2)} MB`);
const say = (key, extra = '') => { message = key; $('status').textContent = (text[lang][key] || '') + extra; };

function render() {
  document.documentElement.lang = lang;
  $('lang').textContent = lang === 'id' ? 'EN' : 'ID';
  document.querySelectorAll('[data-t]').forEach((el) => (el.textContent = text[lang][el.dataset.t]));
  const item = (t) => `<button data-tool="${t.id}" class="${t === tool ? 'on' : ''}"><b>${t.name}</b><small>${t.accept.replaceAll(',', ' ')}</small></button>`;
  $('nav').innerHTML = groups.map((g) => `<div class="menu${g.tools.includes(tool) ? ' current' : ''}"><button aria-haspopup="true">${g.label[lang]}</button><div>${g.tools.map(item).join('')}</div></div>`).join('');
  $('grid').innerHTML = groups.map((g) => `<article><h3>${g.label[lang]}</h3>${g.tools.map(item).join('')}</article>`).join('');
  $('toolName').textContent = tool.name;
  $('accept').textContent = tool.accept;
  $('file').accept = tool.accept;
  if (message) say(message);
}

function clear(note = '') {
  if (url) URL.revokeObjectURL(url);
  url = file = null;
  $('file').value = '';
  $('dl').removeAttribute('href');
  $('fileName').textContent = '';
  $('bar').value = 0;
  $('job').hidden = !note;
  $('drop').hidden = false;
  $('dl').hidden = $('go').hidden = $('reset').hidden = true;
  say(note);
}

function setFile(f) {
  if (!f || busy) return;
  clear();
  const ok = tool.accept.split(',').some((a) => (a.endsWith('/*') ? f.type.startsWith(a.slice(0, -1)) : f.name.toLowerCase().endsWith(a)));
  $('job').hidden = false;
  if (!ok) return say('badType');
  file = f;
  $('drop').hidden = true;
  $('go').hidden = $('reset').hidden = false;
  $('fileName').textContent = `${f.name} (${size(f.size)})`;
}

$('go').onclick = async () => {
  busy = true;
  $('tool').classList.add('busy');
  $('go').hidden = $('reset').hidden = true;
  say(tool.type === 'media' ? 'loading' : 'working');
  try {
    const run = await loaders[tool.type]();
    const { blob, ext } = await run(file, +$('q').value, tool.id, (p) => { $('bar').value = p; if (message === 'loading') say('working'); });
    $('reset').hidden = false;
    $('bar').value = 1;
    if (blob.size >= file.size) return say('same');
    url = URL.createObjectURL(blob);
    Object.assign($('dl'), { href: url, download: `${file.name.replace(/\.[^.]+$/, '')}-aqpress.${ext}`, hidden: false });
    say('done', `: ${size(file.size)} → ${size(blob.size)} (-${Math.round((1 - blob.size / file.size) * 100)}%)`);
  } catch (err) {
    console.error(err);
    say('fail');
    $('reset').hidden = false;
  } finally {
    busy = false;
    $('tool').classList.remove('busy');
  }
};

// Beri jeda agar unduhan sempat dimulai sebelum file dihapus.
$('dl').onclick = () => setTimeout(() => clear('cleared'), 1000);
$('reset').onclick = () => clear();
addEventListener('pagehide', () => clear());
$('file').onchange = (e) => setFile(e.target.files[0]);
$('q').oninput = (e) => ($('qv').value = e.target.value);
$('lang').onclick = () => { lang = lang === 'id' ? 'en' : 'id'; render(); };
const header = document.querySelector('header');
function closeMenus() {
  header.classList.remove('open');
  $('burger').setAttribute('aria-expanded', 'false');
  document.querySelectorAll('.menu.open').forEach((el) => el.classList.remove('open'));
}
$('burger').onclick = () => $('burger').setAttribute('aria-expanded', header.classList.toggle('open'));
addEventListener('resize', () => { if (innerWidth > 900) closeMenus(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeMenus(); document.activeElement.blur(); } });
addEventListener('click', (e) => {
  const top = e.target.closest('.menu > button');
  if (top) {
    const menu = top.parentElement, open = menu.classList.contains('open');
    document.querySelectorAll('.menu.open').forEach((el) => el.classList.remove('open'));
    return menu.classList.toggle('open', !open);
  }
  const pick = e.target.closest('[data-tool]');
  if (!pick) { if (!e.target.closest('.menu, nav, #burger')) closeMenus(); return; }
  if (busy) return;
  tool = tools.find((t) => t.id === pick.dataset.tool);
  clear();
  render();
  closeMenus();
  document.activeElement.blur();
  $('tool').scrollIntoView({ behavior: 'smooth', block: 'center' });
});

addEventListener('dragover', (e) => { e.preventDefault(); $('drop').classList.add('over'); });
addEventListener('dragleave', (e) => { if (!e.relatedTarget) $('drop').classList.remove('over'); });
addEventListener('drop', async (e) => {
  e.preventDefault();
  $('drop').classList.remove('over');
  const { files } = e.dataTransfer;
  if (files.length) return setFile(files[0]);
  const link = e.dataTransfer.getData('text/uri-list').split('\n')[0].trim();
  if (!link || busy) return;
  try {
    const res = await fetch(link);
    if (!res.ok) throw new Error(res.status);
    const blob = await res.blob();
    const name = new URL(link).pathname.split('/').pop() || 'file';
    setFile(new File([blob], name, { type: blob.type }));
  } catch {
    $('job').hidden = false;
    say('badLink');
  }
});
addEventListener('paste', (e) => setFile(e.clipboardData.files[0]));

clear();
render();
