/**
 * Le novità della Home: una scheda ciascuna, con data, che porta alla sua
 * pagina (/novita/<indirizzo>). Il testo sta in src/testi/novita/<indirizzo>.html
 * (e en/, fr/). Per aggiungere una novità: una riga qui e il suo testo.
 * Le più recenti vanno in cima.
 */
import type { Lingua } from './i18n';

export interface Novita {
  indirizzo: string;
  data: string; // AAAA-MM-GG
  titolo: Record<Lingua, string>;
}

export const NOVITA: Novita[] = [
  {
    indirizzo: 'feudi-fliscani',
    data: '2026-12-30',
    titolo: {
      it: 'I Feudi Fliscani risorgono!',
      en: 'The Fieschi Fiefs rise again!',
      fr: 'Les Fiefs des Fieschi renaissent !',
    },
  },
  {
    indirizzo: 'ordinanza-tribogna',
    data: '2026-12-30',
    titolo: {
      it: 'Cassanesi: l’ordinanza del Comune di Tribogna',
      en: 'Cassanesi: the Tribogna municipal ordinance',
      fr: 'Cassanesi : l’arrêté de la commune de Tribogna',
    },
  },
];
