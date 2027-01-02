/* [giro 4156] apre la parata come farebbe un dito: preme il tasto solo se e' davvero in cima; se sopra la Home c'e' una finestra (procuratore, presidente, un momento da ricordare) ne preme
   l'ultimo tasto visibile. Il gioco, con una finestra aperta, ferma «La parata» apposta (freno 23). Ritorna { aperta, tasto, tocchi, finestre } */
export async function toccaParata4156(P, max = 14) {
  const O = { aperta: 0, tasto: '', tocchi: 0, finestre: [] };
  for (let i = 0; i < max; i++) {
    const q = await P.evaluate(() => { if (document.querySelector('[data-cpm="parata4088"]')) return { aperta: 1 };
      const B = [...document.querySelectorAll('button')].filter(x => { const r = x.getBoundingClientRect(); if (r.width < 30 || r.top < 0 || r.bottom > innerHeight + 2 || x.disabled) return false; const e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return e === x || x.contains(e); });
      const p = B.find(x => /parata/i.test(x.innerText) && x.getBoundingClientRect().width > innerWidth * .4), b = p || B.pop(); if (!b) return {}; const t = b.innerText.replace(/\s+/g, ' ').slice(0, 90); b.click(); return p ? { tasto: t } : { finestra: t }; });
    if (q.aperta) { O.aperta = 1; break; } if (q.tasto) { O.tasto = q.tasto; O.tocchi++; } if (q.finestra) O.finestre.push(q.finestra);
    await P.waitForSelector('[data-cpm="parata4088"]', { timeout: 2000 }).then(() => { O.aperta = 1; }, () => 0); if (O.aperta) break; }
  return O; }
