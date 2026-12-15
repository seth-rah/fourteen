<script lang="ts">
  import { t } from '../../app/language.svelte';
  import type { Advice } from '../../ai/coach';
  import type { Text } from '../../content/types';
  import { ui } from '../../content/ui';
  import type { Action } from '../../engine/state';
  import { codeOf } from '../../engine/tiles';
  import type { PlayerView } from '../../engine/view';
  import RichText from '../../ui/RichText.svelte';
  import Note from './Note.svelte';

  let { advice, view }: { advice: Advice; view: PlayerView } = $props();

  const WORDS: Record<Exclude<Action['type'], 'discard'>, string> = {
    tsumo: 'Tsumo',
    ron: 'Ron',
    kan: 'Kan',
    pon: 'Pon',
    chi: 'Chi',
    kita: 'Kita',
    kyuushu: 'Kyuushu Kyuuhai',
    pass: 'Skip',
  };

  function nameOf(action: Action): string {
    if (action.type !== 'discard') return WORDS[action.type];
    const tile = view.hand.find(({ id }) => id === action.tileId);
    const code = tile ? `{${codeOf(tile)}}` : '';
    return action.riichi ? `Riichi ${code}` : `Discard ${code}`;
  }

  const sentence = $derived<Text>({
    en: `${nameOf(advice.action)}: ${advice.reason.en}`,
    de: `${nameOf(advice.action)}: ${advice.reason.de}`,
  });
</script>

<Note label={t(ui.coach)}><p><RichText text={sentence} /></p></Note>
