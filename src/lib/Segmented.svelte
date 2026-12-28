<script lang="ts">
  let {
    label,
    options,
    value = $bindable(),
  }: { label: string; options: string[]; value: string } = $props();
</script>

<div data-cx="segments" role="group" aria-label={label}>
  {#each options as option}<button
      type="button"
      aria-pressed={option === value}
      onclick={() => (value = option)}
    >
      {option}
    </button>{/each}
</div>
