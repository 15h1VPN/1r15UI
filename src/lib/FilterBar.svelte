<script lang="ts">
  let {
    label,
    items,
    value = $bindable(),
  }: {
    label: string;
    items: { name: string; count: number }[];
    value: string;
  } = $props();
</script>

<div data-cx="filters" role="group" aria-label={label}>
  {#each items as item}<button
      type="button"
      aria-pressed={value === item.name}
      onclick={() => (value = item.name)}
    >
      {item.name}<span>{item.count}</span>
    </button>{/each}
</div>
