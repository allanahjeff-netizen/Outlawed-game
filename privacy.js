const $ = i => document.getElementById(i);
$('del').onclick = async () => {
  if (!confirm('Delete your names, points and history from Outlawed? This cannot be undone.')) return; $('del').disabled = true; let id = ''; try { id = JSON.parse(localStorage.getItem('outlawed.id')) || ''; } catch {}
  try { if (id) { const r = await fetch('/api/forget', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ device: id }) }); if (!r.ok) throw new Error((await r.json()).error); } for (const k of Object.keys(localStorage)) if (k.startsWith('outlawed.')) localStorage.removeItem(k); sessionStorage.clear(); $('done').textContent = 'Done. Everything linked to this browser is deleted.'; } catch (e) { $('done').textContent = e.message || 'That did not work. Try again.'; $('del').disabled = false; }
};
fetch('/api/status').then(r => r.json()).then(s => { if (s.contact) $('who').textContent = `Questions? Contact ${s.contact}.`; }).catch(() => {});
