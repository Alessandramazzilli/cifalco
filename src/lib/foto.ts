/**
 * Foto dentro i testi lunghi. Ogni foto va dopo il paragrafo che inizia con
 * il testo indicato (in italiano): i testi tradotti hanno gli stessi
 * paragrafi nello stesso ordine, quindi la foto cade nello stesso punto in
 * ogni lingua.
 */
import { testo } from './testi';
import { type Lingua, t } from './i18n';

/**
 * Dove va ogni foto (sempre in base al testo italiano):
 * - dopo: dopo il paragrafo che inizia con questo testo;
 * - contiene: dopo il primo paragrafo che contiene questo testo (HTML);
 * - sezione: dopo il primo paragrafo sotto il titolo con questo id;
 * - fine: dopo l'ultimo paragrafo.
 * Con più foto (es. gli stemmi) le foto stanno affiancate, ognuna con la
 * sua didascalia. Le didascalie sono in src/lib/i18n.ts (altFoto).
 */
interface Posto {
  dopo?: string;
  contiene?: string;
  sezione?: string;
  fine?: boolean; // in fondo al testo
  foto: string | string[];
  autore?: string; // es. 'G. Ferretti' → «Immagine di G. Ferretti»
}

const FOTO_NEL_TESTO: Record<string, Posto[]> = {
  'approfondimenti/cenni-storici': [
    { dopo: 'Nemmeno il ritrovamento', foto: 'tabula-traianea.jpg' },
    { sezione: 'l-alto-medio-evo-longobardi-monasteri-e-primi-cammini-sull-appennino-ligure', foto: 'alto-medioevo-crinale.jpg' },
    { sezione: 'il-basso-medio-evo-malaspina-fieschi-doria', foto: ['stemma-malaspina.png', 'stemma-fieschi.png', 'stemma-doria.png'] },
    { sezione: 'napoleone-e-la-fine-dei-feudi-imperiali-liguri', foto: 'feudi-imperiali.jpg' },
  ],
  'approfondimenti/civilta-rurale': [
    { sezione: 'il-sale', foto: 'carro-aratro.jpg' },
    { sezione: 'la-via-patranica', foto: 'sentiero-crinale-albero.jpg' },
    { sezione: 'le-altre-vie-del-sale', foto: 'sentiero-nel-bosco.jpg' },
    { sezione: 'a-dorso-di-mulo', foto: 'muli.png', autore: 'G. Ferretti' },
    { sezione: 'la-civilta-rurale-sulle-vie-del-sale-e-i-loro-abitanti', foto: 'finestra-casa-pietra.jpg' },
    { sezione: 'i-centri-abitati', foto: 'vicolo-borgo.jpg' },
    { sezione: 'comuni-comunalie-e-comunelli', foto: 'faggio-passu-sbirri.jpg' },
  ],
  'approfondimenti/natura-e-paesaggio': [
    { sezione: 'sale-e-saline', foto: 'prato-campanile.jpg' },
    { sezione: 'il-regno-della-faggeta', foto: 'faggeta-tronchi.jpg' },
    { sezione: 'rocce-e-ambienti-rocciosi', foto: 'rocce-tre-pallini.jpg' },
    { dopo: 'Attorno alle zone umide', foto: 'girini.jpg' },
    { dopo: 'In maggio, quando la parete sud', foto: 'ginestre-monte-caucaso.jpg' },
    { sezione: 'la-val-fontanabuona', foto: 'ponte-muschio.jpg' },
    { sezione: 'il-parco-del-m-di-portofino', foto: 'ulivi-mare-portofino.jpg' },
  ],
  'approfondimenti/tappe': [
    { contiene: '<strong>Oneto</strong>', foto: 'oneto-casa-pietra.jpg' },
    { contiene: '<strong>Cerignale</strong>', foto: 'cerignale-vicolo.jpg' },
    { contiene: '<strong>Canfernasca</strong>', foto: 'canfernasca-ponte.jpg' },
    { contiene: '<strong>Orezzoli</strong>', foto: 'orezzoli-valle.jpg' },
    { contiene: '<strong>M. Dego</strong>', foto: 'cappella-monte-dego.jpg' },
    { contiene: '<strong>Montarlone</strong>', foto: 'croce-vetta-nuvole.jpg' },
    { contiene: '<strong>Fontanigorda</strong>', foto: 'fontanigorda-panorama.jpg' },
    { contiene: '<strong>Costafinale</strong>', foto: 'costafinale-ruderi.jpg' },
    { dopo: 'Questa deviazione è un vero spettacolo', foto: 'ruscello-casanova.jpg' },
    { contiene: '<strong>M. Caucaso</strong>', foto: 'monte-caucaso-terrazza.jpg' },
    { dopo: 'Giunti a fondovalle, si entra nella piccola', foto: 'chiesa-gattorna.jpg' },
    { contiene: 'Madonna di Caravaggio</strong>', foto: 'santuario-caravaggio.jpg' },
    { dopo: 'Eppure, merita certamente una visita', foto: 'vista-tigullio-orsena.jpg' },
    { contiene: 'Millenaria', foto: 'ruta-millenaria.jpg' },
    { dopo: 'Come spiegato nella sezione', foto: 'castello-paraggi.jpg' },
    { contiene: 'San Sebastiano', foto: 'san-sebastiano-vicolo.jpg' },
    { fine: true, foto: 'portofino-scalinata.jpg' },
  ],
};

const paragrafi = (h: string) => [...h.matchAll(/<p[\s>][\s\S]*?<\/p>/g)];

/** Indice (tra i paragrafi del testo italiano) del paragrafo dopo cui va la foto. */
function indice(italiano: string, posto: Posto): number {
  const ps = paragrafi(italiano);
  if (posto.fine) return ps.length - 1;
  if (posto.dopo) return ps.findIndex((m) => m[0].replace(/<[^>]+>/g, '').startsWith(posto.dopo!));
  if (posto.contiene) return ps.findIndex((m) => m[0].includes(posto.contiene!));
  const titolo = italiano.search(new RegExp(`<h[23][^>]*id="${posto.sezione}"`));
  return titolo < 0 ? -1 : ps.findIndex((m) => m.index! > titolo);
}

/**
 * Foto con la didascalia sotto. Le foto di Luchino non hanno didascalia;
 * la mostrano solo queste e quelle con un autore (`autore`).
 */
const CON_DIDASCALIA = new Set(['tabula-traianea.jpg', 'stemma-malaspina.png', 'stemma-fieschi.png', 'stemma-doria.png']);

/** Il testo di una pagina con le sue foto già inserite. */
export function testoConFoto(nome: string, lingua: Lingua): string {
  let html = testo(nome, lingua);
  const T = t(lingua);
  const italiano = testo(nome, 'it');
  // Dal fondo verso l'inizio, così gli indici dei paragrafi restano validi.
  const posti = (FOTO_NEL_TESTO[nome] ?? [])
    .map((p) => ({ ...p, n: indice(italiano, p) }))
    .filter((p) => p.n >= 0)
    .sort((a, b) => b.n - a.n);
  for (const posto of posti) {
    const bersaglio = paragrafi(html)[posto.n];
    if (!bersaglio) continue;
    const fine = bersaglio.index! + bersaglio[0].length;
    const credito = posto.autore ? `<br><span class="figura__credito">${T.immagineDi} ${posto.autore}</span>` : '';
    const img = (f: string) => `<img src="/immagini/${f}" alt="${T.altFoto[f] ?? ''}" loading="lazy" decoding="async">`;
    const didascalia = (f: string) =>
      posto.autore || CON_DIDASCALIA.has(f) ? `<figcaption>${T.altFoto[f] ?? ''}${credito}</figcaption>` : '';
    const figura = Array.isArray(posto.foto)
      ? `<div class="figure-affiancate">${posto.foto
          .map((f) => `<figure class="figura">${img(f)}${didascalia(f)}</figure>`)
          .join('')}</div>`
      : `<figure class="figura figura--larga">${img(posto.foto)}${didascalia(posto.foto)}</figure>`;
    html = html.slice(0, fine) + figura + html.slice(fine);
  }
  return html;
}
