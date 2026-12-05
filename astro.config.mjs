import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Quando il sito avrà un dominio definitivo, aggiorna `site` qui sotto:
// serve per sitemap, Open Graph e URL canonici.
export default defineConfig({
  site: 'https://anticaviadelcifalco.it',
  integrations: [sitemap({ filter: (pagina) => !pagina.includes('/stampa/') })],
  trailingSlash: 'never',
  // I vecchi indirizzi continuano a funzionare.
  redirects: {
    '/progetto': '/chi-siamo',
    '/itinerario': '/fare-il-cammino/quanto-dura',
    '/itinerario/descrizione-dettagliata': '/fare-il-cammino/descrizione-dettagliata',
    '/fare-il-cammino/organizzare-il-viaggio': '/fare-il-cammino/quanto-dura',
    '/fare-il-cammino/come-arrivare': '/fare-il-cammino/arrivare-rientrare-vie-di-fuga',
    '/fare-il-cammino/rientrare': '/fare-il-cammino/arrivare-rientrare-vie-di-fuga#rientrare',
    '/fare-il-cammino/vie-di-fuga': '/fare-il-cammino/arrivare-rientrare-vie-di-fuga#vie-di-fuga',
    '/itinerario/informazioni-pratiche': '/fare-il-cammino',
    '/percorso': '/fare-il-cammino/quanto-dura',
    '/mappa': '/fare-il-cammino/mappa-gpx',
    '/info-pratiche': '/fare-il-cammino',
    '/punti-di-interesse': '/approfondimenti/tappe',
    '/storia-e-territorio': '/approfondimenti/cenni-storici',
    '/rete-di-cammini': '/intorno/altri-cammini',
    '/dicono-di-noi': '/intorno',
  },

  build: {
    inlineStylesheets: 'auto',
  },
});
