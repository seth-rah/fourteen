<script lang="ts">
  import { t } from '../app/language.svelte';
  import type { Level } from '../content/types';
  import { levelNames } from '../content/ui';

  let { level }: { level: Level } = $props();
</script>

<span class="level {level}">{t(levelNames[level])}</span>

<style>
  .level {
    display: inline-flex;
    gap: 0.4rem;
    align-items: center;
    color: var(--muted);
    font-size: 0.85rem;
    white-space: nowrap;
  }

  .level::before {
    content: '';
    width: 0.7rem;
    height: 0.7rem;
    border-radius: 999px;
    background: var(--level);
  }

  .essential {
    --level: #3fb267;
  }

  .useful {
    --level: #e5c542;
  }

  .advanced {
    --level: #ec8f35;
  }

  .niche {
    --level: #e0474c;
  }
</style>
