/**
 * Accesso ai testi del sito (src/testi/**.html).
 * I testi sono HTML semplice, modificabile senza toccare il codice.
 */
import { type Lingua, localizzaHtml } from './i18n';

const file = import.meta.glob('../testi/**/*.html', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

/**
 * Il testo di una pagina, es. testo('fare-il-cammino/premessa', 'en').
 * Per inglese e francese legge src/testi/en/… e src/testi/fr/…; se la
 * traduzione manca, mostra l'italiano. I link interni prendono la lingua.
 */
export function testo(nome: string, lingua: Lingua = 'it'): string {
  const tradotto = lingua === 'it' ? undefined : file[`../testi/${lingua}/${nome}.html`];
  const h = tradotto ?? file[`../testi/${nome}.html`];
  if (h === undefined) throw new Error(`Testo mancante: src/testi/${nome}.html`);
  return localizzaHtml(h.replace(/^<!--[\s\S]*?-->\s*/, ''), lingua);
}

/** Divide un testo nei punti marcati con <!-- NOME -->. */
export function dividi(h: string, segnaposto: string): [string, string] {
  const marca = `<!-- ${segnaposto} -->`;
  const i = h.indexOf(marca);
  if (i < 0) return [h, ''];
  return [h.slice(0, i), h.slice(i + marca.length)];
}

/** I titoli <h2 id="…"> di un testo, per l'indice laterale. */
export function titoli(h: string): { id: string; titolo: string; livello: number }[] {
  const re = /<(h2|h3)\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/\1>|<strong id="([^"]+)">([\s\S]*?)<\/strong>/g;
  const trovati = [...h.matchAll(re)].map((m) => ({
    id: m[2] ?? m[4],
    titolo: (m[3] ?? m[5]).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(),
    livello: m[1] === 'h2' ? 1 : 2,
  }));
  // Senza <h2> nel testo, tutti i titoli stanno al primo livello.
  return trovati.some((t) => t.livello === 1) ? trovati : trovati.map((t) => ({ ...t, livello: 1 }));
}

/** Dà un'ancora a ogni località in grassetto (la prima volta che compare), per l'indice. */
export function ancoreGrassetti(h: string): string {
  const visti = new Set<string>();
  return h.replace(/<strong>([^<]+)<\/strong>/g, (tutto, nome: string) => {
    const id = 'luogo-' + nome.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (visti.has(id)) return tutto;
    visti.add(id);
    return `<strong id="${id}">${nome}</strong>`;
  });
}

/** Le prime righe di un testo (testo semplice), per le anteprime. */
export function anteprima(h: string, caratteri = 260): string {
  // Le citazioni (<figure>) non fanno da anteprima.
  const primo = h.replace(/<figure[\s\S]*?<\/figure>/g, '').match(/<p[^>]*>([\s\S]*?)<\/p>/);
  const t = (primo ? primo[1] : h)
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (t.length <= caratteri) return t;
  return t.slice(0, t.lastIndexOf(' ', caratteri)).replace(/[,;:.]$/, '') + '…';
}

/** Nome del testo associato a un indirizzo di pagina. */
export function nomeTesto(href: string): string {
  return href.split('#')[0].replace(/^\/(en|fr)(?=\/)/, '').replace(/^\//, '');
}
