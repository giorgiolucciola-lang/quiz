// ════════════════════════════════════════════════════════════
//  PUNTEGGIO — conta solo le risposte giuste, in tutte le sezioni
//  (Quiz parole, Ripasso errori, Pratica, Frasi). Si azzera ogni giorno;
//  il totale di sempre compare toccando il riquadro.
//  Salvato sul dispositivo: chiave ep_score = { day, today, total, best }
// ════════════════════════════════════════════════════════════
(function () {
  const KEY = 'ep_score';
  const todayStr = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };

  function load() {
    let s;
    try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { s = null; }
    if (!s || typeof s !== 'object') s = { day: todayStr(), today: 0, total: 0, best: 0 };
    if (s.day !== todayStr()) { s.day = todayStr(); s.today = 0; }
    return s;
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }

  const css = `
    #ep-score { display:inline-flex; align-items:center; gap:6px; padding:4px 12px; border-radius:20px;
      background:#fff8e1; border:1px solid #f3d27a; color:#8a6100; font-family:'Outfit',sans-serif;
      font-size:13px; font-weight:600; cursor:pointer; position:relative; white-space:nowrap; user-select:none; }
    #ep-score .eps-n { font-size:16px; font-variant-numeric:tabular-nums; transition:transform .25s; display:inline-block; }
    #ep-score .eps-l { font-weight:500; font-size:12px; }
    #ep-score.bump .eps-n { transform:scale(1.45); }
    #ep-score .eps-plus { position:absolute; right:6px; top:-4px; color:#2a7a4a; font-weight:700; font-size:13px;
      pointer-events:none; animation:epsUp .9s ease-out forwards; }
    @keyframes epsUp { from { opacity:1; transform:translateY(0); } to { opacity:0; transform:translateY(-18px); } }`;

  let el = null, showTotal = false;
  function render() {
    if (!el) return;
    const s = load();
    el.innerHTML = showTotal
      ? `⭐ <span class="eps-n">${s.total}</span><span class="eps-l">in totale</span>`
      : `⭐ <span class="eps-n">${s.today}</span><span class="eps-l">giuste oggi</span>`;
    el.title = `Risposte giuste — oggi: ${s.today} · record di un giorno: ${s.best} · in totale: ${s.total}\n(tocca per passare da oggi al totale)`;
  }
  function mount() {
    const nav = document.querySelector('nav');
    if (!nav || document.getElementById('ep-score')) return;
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    el = document.createElement('div'); el.id = 'ep-score';
    el.onclick = () => { showTotal = !showTotal; render(); };
    const title = nav.querySelector('.nav-title');
    if (title && title.nextSibling) nav.insertBefore(el, title.nextSibling); else nav.appendChild(el);
    render();
  }

  window.epScore = {
    // +1 per ogni risposta giusta; -1 se una risposta giusta viene annullata
    add(n) {
      n = n || 1;
      const s = load();
      s.today = Math.max(0, s.today + n);
      s.total = Math.max(0, s.total + n);
      s.best = Math.max(s.best || 0, s.today);
      save(s); render();
      if (el && n > 0) {
        el.classList.add('bump'); setTimeout(() => el && el.classList.remove('bump'), 250);
        const p = document.createElement('span'); p.className = 'eps-plus'; p.textContent = '+' + n;
        el.appendChild(p); setTimeout(() => p.remove(), 900);
      }
    },
    get: load
  };
  // Se l'app resta aperta oltre la mezzanotte, il contatore di oggi riparte da zero
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') render(); });
  window.addEventListener('storage', e => { if (e.key === KEY) render(); }); // altre schede aperte
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
