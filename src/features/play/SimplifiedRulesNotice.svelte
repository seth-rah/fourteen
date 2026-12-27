<script lang="ts">
  import { t } from '../../app/language.svelte';
  import { simplifiedRules } from '../../content/simplifiedRules';
  import NoticeBox from '../../ui/NoticeBox.svelte';
  import RichText from '../../ui/RichText.svelte';
</script>

<NoticeBox sign="🔰" title={t(simplifiedRules.title)}>
  <p>{t(simplifiedRules.reason)}</p>
  <ul>
    <li><RichText text={simplifiedRules.calls} /></li>
    <li><RichText text={simplifiedRules.furiten} /></li>
  </ul>
</NoticeBox>
