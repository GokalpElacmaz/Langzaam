/**
 * Everyday words that the course never taught although they are among the most frequent words of Dutch
 * (gewoon, zoals, ding, manier …). They are folded into existing core lessons as extra vocabulary: one file per
 * lesson, each a list of entries { id, dutch?, article?, english, forms?, examples: [[nl, en], [nl, en], [nl, en, accept?]] }.
 * `src/curriculum/everyday.js` builds their pages; `docs/agent-briefs/everyday-author.md` says how to write them.
 */
import e_ik_lees from './ik-lees.js';
import e_vandaag from './vandaag.js';
import e_twee_katten from './twee-katten.js';
import e_mijn_familie from './mijn-familie.js';
import e_ik_kan from './ik-kan.js';
import e_op_maandag from './op-maandag.js';
import e_gisteren from './gisteren.js';
import e_omdat from './omdat.js';
import e_wachten_op from './wachten-op.js';
import e_had_gedaan from './had-gedaan.js';
import e_kunt_u from './kunt-u.js';
import e_als_ik_rijk_was from './als-ik-rijk-was.js';
import e_sollicitatie from './sollicitatie.js';
import e_wordt_gebouwd from './wordt-gebouwd.js';
import e_is_gebouwd from './is-gebouwd.js';
import e_laten from './laten.js';
import e_mening from './mening.js';
import e_hoe_meer from './hoe-meer.js';
import e_volgens_de_krant from './volgens-de-krant.js';
import e_had_ik_maar from './had-ik-maar.js';
import e_belgie from './belgie.js';
import e_college from './college.js';
import e_betoog from './betoog.js';
import e_onderzoek_doen from './onderzoek-doen.js';
import e_presentatie from './presentatie.js';
import e_uitdrukkingen from './uitdrukkingen.js';
import e_afstuderen from './afstuderen.js';

export const everydayEntries = {
  'ik-lees': e_ik_lees,
  'vandaag': e_vandaag,
  'twee-katten': e_twee_katten,
  'mijn-familie': e_mijn_familie,
  'ik-kan': e_ik_kan,
  'op-maandag': e_op_maandag,
  'gisteren': e_gisteren,
  'omdat': e_omdat,
  'wachten-op': e_wachten_op,
  'had-gedaan': e_had_gedaan,
  'kunt-u': e_kunt_u,
  'als-ik-rijk-was': e_als_ik_rijk_was,
  'sollicitatie': e_sollicitatie,
  'wordt-gebouwd': e_wordt_gebouwd,
  'is-gebouwd': e_is_gebouwd,
  'laten': e_laten,
  'mening': e_mening,
  'hoe-meer': e_hoe_meer,
  'volgens-de-krant': e_volgens_de_krant,
  'had-ik-maar': e_had_ik_maar,
  'belgie': e_belgie,
  'college': e_college,
  'betoog': e_betoog,
  'onderzoek-doen': e_onderzoek_doen,
  'presentatie': e_presentatie,
  'uitdrukkingen': e_uitdrukkingen,
  'afstuderen': e_afstuderen,
};
