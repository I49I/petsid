
async function load() {
  const meta = document.getElementById('meta');
  const cards = document.getElementById('cards');
  const tpl = document.getElementById('card-tpl');

  try {
    const res = await fetch('/pets.json', {cache: 'no-store'});
    if(!res.ok) throw new Error('No se pudo cargar pets.json');
    const data = await res.json();
    meta.textContent = `${data.count} items · actualizado: ${new Date(data.timestamp).toLocaleString()}`;

    if(!Array.isArray(data.pets) || data.pets.length === 0) {
      cards.innerHTML = '<p>No hay pets — sube el archivo pets.json</p>';
      return;
    }

    const frag = document.createDocumentFragment();
    data.pets.forEach(p=>{
      const el = tpl.content.cloneNode(true);
      el.querySelector('.name').textContent = p.brainrotName || '—';
      el.querySelector('.value').textContent = p.value || '—';
      el.querySelector('.id').textContent = 'jobId: ' + (p.jobId||'—');
      el.querySelector('.added').textContent = 'added: ' + (p.addedAt ? new Date(p.addedAt).toLocaleString() : '—');
      frag.appendChild(el);
    });
    cards.appendChild(frag);
  } catch(e) {
    meta.textContent = 'Error cargando datos';
    cards.innerHTML = '<pre style="color:#7f1d1d">Error: '+String(e)+'</pre>';
  }
}

window.addEventListener('DOMContentLoaded', load);
