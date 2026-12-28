// Drag and drop for the photo boxes. Choosing a file still works.
const css = document.createElement('style');
css.textContent = 'input[type=file]{border:2px dashed var(--muted);padding:26px 12px;cursor:pointer}label.over input[type=file]{border-color:var(--a);outline:3px solid var(--a)}';
document.head.append(css);

const zone = e => {
  const label = e.target.closest?.('label');
  return label?.querySelector('input[type=file]') ? label : null;
};
const hasFiles = e => e.dataTransfer?.types.includes('Files');
const clear = () => document.querySelectorAll('label.over').forEach(l => l.classList.remove('over'));

document.addEventListener('dragover', e => {
  if (!hasFiles(e)) return;
  e.preventDefault(); // stops the browser from opening the picture
  clear();
  const z = zone(e);
  e.dataTransfer.dropEffect = z ? 'copy' : 'none';
  z?.classList.add('over');
});
document.addEventListener('dragleave', e => { if (!e.relatedTarget) clear(); });
document.addEventListener('drop', e => {
  if (!hasFiles(e)) return;
  e.preventDefault();
  clear();
  const input = zone(e)?.querySelector('input[type=file]');
  const file = [...e.dataTransfer.files].find(f => f.type.startsWith('image/'));
  if (!input || !file) return;
  const data = new DataTransfer();
  data.items.add(file);
  input.files = data.files;
  input.dispatchEvent(new Event('change', { bubbles: true }));
});
