<script lang="ts">
  type PortraitMood = 'neutral' | 'pleased' | 'thoughtful' | 'concerned' | 'welcoming' | 'encouraging' | 'excited';
  let { character, name = '', mood = 'neutral' }: { character: string; name?: string; mood?: PortraitMood; initials?: string } = $props();
  const portraitImages: Record<string, Partial<Record<PortraitMood, string>>> = {
    president: {
      neutral: '/assets/portraits/small/president-disantis-neutral.webp', pleased: '/assets/portraits/small/president-disantis-pleased.webp', thoughtful: '/assets/portraits/small/president-disantis-thoughtful.webp', concerned: '/assets/portraits/small/president-disantis-concerned.webp'
    },
    sutton: {
      neutral: '/assets/portraits/small/sutton-disantis-neutral.webp', pleased: '/assets/portraits/small/sutton-disantis-pleased.webp', concerned: '/assets/portraits/small/sutton-disantis-concerned.webp', excited: '/assets/portraits/small/sutton-disantis-excited.webp'
    },
    venello: {
      welcoming: '/assets/portraits/small/ben-venello-welcoming.webp', encouraging: '/assets/portraits/small/ben-venello-encouraging.webp', thoughtful: '/assets/portraits/small/ben-venello-thoughtful.webp', concerned: '/assets/portraits/small/ben-venello-concerned.webp'
    },
    wren: {
      neutral: '/assets/portraits/small/wren-castellano-neutral.webp', pleased: '/assets/portraits/small/wren-castellano-pleased.webp', thoughtful: '/assets/portraits/small/wren-castellano-thoughtful.webp', concerned: '/assets/portraits/small/wren-castellano-concerned.webp'
    },
    eleanor: {
      neutral: '/assets/portraits/small/eleanor-vance-neutral.webp', pleased: '/assets/portraits/small/eleanor-vance-pleased.webp', thoughtful: '/assets/portraits/small/eleanor-vance-thoughtful.webp', concerned: '/assets/portraits/small/eleanor-vance-concerned.webp'
    },
    sterling: {
      neutral: '/assets/portraits/small/sarah-sterling-neutral.webp', pleased: '/assets/portraits/small/sarah-sterling-pleased.webp', thoughtful: '/assets/portraits/small/sarah-sterling-thoughtful.webp', concerned: '/assets/portraits/small/sarah-sterling-concerned.webp'
    },
    diane: {
      neutral: '/assets/portraits/small/diane-okafor-neutral.webp', pleased: '/assets/portraits/small/diane-okafor-pleased.webp', thoughtful: '/assets/portraits/small/diane-okafor-thoughtful.webp', concerned: '/assets/portraits/small/diane-okafor-concerned.webp'
    },
    tom: {
      neutral: '/assets/portraits/small/tom-bracewell-neutral.webp', pleased: '/assets/portraits/small/tom-bracewell-pleased.webp', thoughtful: '/assets/portraits/small/tom-bracewell-thoughtful.webp', concerned: '/assets/portraits/small/tom-bracewell-concerned.webp'
    },
    marcus: {
      neutral: '/assets/portraits/small/marcus-vance-neutral.webp', pleased: '/assets/portraits/small/marcus-vance-pleased.webp', thoughtful: '/assets/portraits/small/marcus-vance-thoughtful.webp', concerned: '/assets/portraits/small/marcus-vance-concerned.webp'
    },
    regina: {
      neutral: '/assets/portraits/small/regina-alvarez-neutral.webp', pleased: '/assets/portraits/small/regina-alvarez-pleased.webp', thoughtful: '/assets/portraits/small/regina-alvarez-thoughtful.webp', concerned: '/assets/portraits/small/regina-alvarez-concerned.webp'
    },
    kane: {
      neutral: '/assets/portraits/small/augustus-kane-neutral.webp', pleased: '/assets/portraits/small/augustus-kane-pleased.webp', thoughtful: '/assets/portraits/small/augustus-kane-thoughtful.webp', concerned: '/assets/portraits/small/augustus-kane-concerned.webp'
    },
    lucia: {
      neutral: '/assets/portraits/small/lucia-marchetti-neutral.webp', pleased: '/assets/portraits/small/lucia-marchetti-pleased.webp', thoughtful: '/assets/portraits/small/lucia-marchetti-thoughtful.webp', concerned: '/assets/portraits/small/lucia-marchetti-concerned.webp'
    },
    gus: { neutral: '/assets/portraits/small/gus-whitfield-neutral.webp' },
    selena: { neutral: '/assets/portraits/small/selena-marsh-neutral.webp' },
    luciana: {
      neutral: '/assets/portraits/small/luciana-abbonizio-neutral.webp', pleased: '/assets/portraits/small/luciana-abbonizio-pleased.webp', thoughtful: '/assets/portraits/small/luciana-abbonizio-thoughtful.webp', concerned: '/assets/portraits/small/luciana-abbonizio-concerned.webp'
    },
    anand: { neutral: '/assets/portraits/small/priya-anand-neutral.webp' },
    yates: { neutral: '/assets/portraits/small/robin-yates-neutral.webp' },
    delgado: { neutral: '/assets/portraits/small/hank-delgado-neutral.webp' },
    cho: { neutral: '/assets/portraits/small/naomi-cho-neutral.webp' },
    boone: { neutral: '/assets/portraits/small/cyrus-boone-neutral.webp' },
    judd: { neutral: '/assets/portraits/small/alma-judd-neutral.webp' },
    okonkwo: { neutral: '/assets/portraits/small/dez-okonkwo-neutral.webp' },
    callahan: { neutral: '/assets/portraits/small/fritz-callahan-neutral.webp' },
    reinholt: { neutral: '/assets/portraits/small/otis-reinholt-neutral.webp' },
    tillson: { neutral: '/assets/portraits/small/marv-tillson-neutral.webp' },
    falkenrath: { neutral: '/assets/portraits/small/ines-falkenrath-neutral.webp' },
    pruitt: { neutral: '/assets/portraits/small/earl-pruitt-neutral.webp' },
    boykin: { neutral: '/assets/portraits/small/ada-boykin-neutral.webp' },
    kroft: { neutral: '/assets/portraits/small/silas-kroft-neutral.webp' },
    osgood: { neutral: '/assets/portraits/small/clem-osgood-neutral.webp' },
    iverson: { neutral: '/assets/portraits/small/walt-iverson-neutral.webp' },
    nakamura: { neutral: '/assets/portraits/small/bee-nakamura-neutral.webp' },
    fitch: { neutral: '/assets/portraits/small/roland-fitch-neutral.webp' },
    vasquez: { neutral: '/assets/portraits/small/corinne-vasquez-neutral.webp' },
    ashworth: { neutral: '/assets/portraits/small/del-ashworth-neutral.webp' },
    abner: {
      neutral: '/assets/portraits/small/abner-mendoza-neutral.webp', pleased: '/assets/portraits/small/abner-mendoza-pleased.webp', thoughtful: '/assets/portraits/small/abner-mendoza-thoughtful.webp', concerned: '/assets/portraits/small/abner-mendoza-concerned.webp'
    }
  };
  // Part of a character's name, then the portrait set it uses.
  const portraitNames: [string, string][] = [['wren', 'wren'], ['sterling', 'sterling'], ['diane', 'diane'], ['bracewell', 'tom'], ['marcus', 'marcus'], ['eleanor', 'eleanor'], ['alvarez', 'regina'], ['kane', 'kane'], ['marchetti', 'lucia'], ['whitfield', 'gus'], ['selena', 'selena'], ['abbonizio', 'luciana'], ['anand', 'anand'], ['yates', 'yates'], ['delgado', 'delgado'], ['cho', 'cho'], ['boone', 'boone'], ['judd', 'judd'], ['okonkwo', 'okonkwo'], ['callahan', 'callahan'], ['reinholt', 'reinholt'], ['tillson', 'tillson'], ['falkenrath', 'falkenrath'], ['pruitt', 'pruitt'], ['boykin', 'boykin'], ['kroft', 'kroft'], ['osgood', 'osgood'], ['iverson', 'iverson'], ['nakamura', 'nakamura'], ['fitch', 'fitch'], ['vasquez', 'vasquez'], ['ashworth', 'ashworth']];
  let named = $derived(character === 'npc' ? portraitNames.find(([part]) => name.toLowerCase().includes(part))?.[1] ?? 'npc' : character);
  // Anyone without a portrait gets the Capitol medallion.
  let image = $derived(portraitImages[named]?.[mood] ?? portraitImages[named]?.neutral ?? '/assets/rotunda/medallion.webp');
</script>

<div class={`pixel-portrait portrait-${named}`}>
  <img src={image} alt={`${name || character} portrait`} />
</div>
