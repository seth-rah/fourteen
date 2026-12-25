<script lang="ts" generics="Value extends string">
  interface Props {
    label: string;
    options: { value: Value; label: string; title?: string }[];
    value: Value;
    hideLabel?: boolean;
  }

  let { label, options, value = $bindable(), hideLabel = false }: Props = $props();
  const name = $props.id();
</script>

<fieldset>
  <legend class:visually-hidden={hideLabel}>{label}</legend>
  <div class="options">
    {#each options as option (option.value)}
      <label title={option.title}>
        <input type="radio" {name} value={option.value} bind:group={value} />
        <span>{option.label}</span>
      </label>
    {/each}
  </div>
</fieldset>

<style>
  fieldset {
    margin: 0;
    padding: 0;
    border: 0;
  }

  legend {
    margin-bottom: 0.5rem;
    padding: 0;
    font-weight: 600;
  }

  .options {
    display: inline-flex;
    flex-wrap: wrap;
    padding: 3px;
    border: 1px solid var(--line);
    border-radius: 1.4rem;
  }

  input {
    position: absolute;
    opacity: 0;
  }

  span {
    display: grid;
    place-items: center;
    min-width: var(--choice-option-width, 2.75rem);
    min-height: 2.25rem;
    padding-inline: var(--choice-option-padding, 0.8rem);
    border-radius: 999px;
    color: var(--muted);
    cursor: pointer;
  }

  input:checked + span {
    background: var(--accent);
    color: var(--on-accent);
    font-weight: 700;
  }

  input:focus-visible + span {
    outline: 3px solid var(--text);
    outline-offset: 2px;
  }
</style>
