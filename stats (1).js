// Visitor stats with GoatCounter. Put your code between the quotes.
const GOAT_CODE = 'if2-2026';

if (GOAT_CODE !== 'YOUR-CODE') {
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = `https://${GOAT_CODE}.goatcounter.com/count`;
  document.head.append(s);
}

// Count clicks on the save and share buttons, per style
document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const action = ['gif', 'share', 'all'].includes(b.id) ? b.id
    : b.textContent.startsWith('Save slide ') ? 'slide' : null;
  if (!action || !window.goatcounter?.count) return;
  const style = location.pathname.split('/').pop().replace('.html', '') || 'home';
  window.goatcounter.count({ path: `${action}-${style}`, event: true });
}, true);
