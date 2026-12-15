/* [giro 1000 · PO-1196] Lettura del riquadro dell'offerta per la matrice carriere.
   Causa misurata: `innerText` rende il testo GIA' trasformato dal CSS (il nome del club e' in `text-transform:uppercase`:
   «FC LEONESSA»), e il confronto era sensibile alle maiuscole contro «FC Leonessa» → 24 «club non identificato» su offerte
   perfettamente valide. In piu' il riquadro puo' non essere ancora nel DOM dopo i 90 ms fissi (letto vuoto).
   Rosso: CPM_NO_G1000=1 = lettura di prima (case-sensitive, una lettura sola). */
const vecchio = () => !!process.env.CPM_NO_G1000;
const norm = (s) => String(s || '').toLocaleUpperCase('it').replace(/\s+/g, ' ');
export const offerClub = (text, clubs, current) => vecchio()
  ? clubs.filter(x => x.id !== current).sort((a, b) => b.n.length - a.n.length).find(x => text.includes(x.n))
  : (() => { const t = norm(text); return clubs.filter(x => x.id !== current).sort((a, b) => b.n.length - a.n.length).find(x => t.includes(norm(x.n))); })();
/* Aspetta il riquadro (si attende un evento, non un tempo fisso): fino a 3 s, ogni 100 ms. */
export async function leggiOfferta(page, sleep, max = 30) {
  let modal = '';
  for (let i = 0; i < (vecchio() ? 1 : max); i++) {
    modal = await page.evaluate(() => document.querySelector('[data-cpm="offerta23"]')?.innerText || '');
    if (modal) break; await sleep(100);
  }
  return modal;
}
/* Il riquadro puo' non esserci perche' l'offerta aspetta un'intervista gia' in coda (regola del gioco, giro 483: mai due finestre
   impilate): l'offerta c'e', e il suo club si legge dallo stato (`offerta635`), non dal DOM. Ritorna il club o null. */
export async function offertaInCoda(page, clubs, current) {
  if (vecchio()) return null;
  const o = await page.evaluate(() => { try { return window.__CPM_CAREER.offerta635(); } catch (e) { return null; } });
  const id = o && o.club && o.club.id;
  return (id && id !== current && clubs.find(x => x.id === id)) || null;
}
