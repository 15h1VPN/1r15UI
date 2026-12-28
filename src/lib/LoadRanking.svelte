<script lang="ts">
  import Sparkline from "./Sparkline.svelte";
  let {
    items,
    threshold = 80,
    onselect,
  }: {
    items: { name: string; detail: string; values: number[] }[];
    threshold?: number;
    onselect: (name: string) => void;
  } = $props();
  const ranked = $derived(
    [...items].sort(
      (a, b) => (b.values.at(-1) ?? -1) - (a.values.at(-1) ?? -1),
    ),
  );
</script>

<div data-cx="ranking">
  {#each ranked as item}<button
      type="button"
      onclick={() => onselect(item.name)}
    >
      <span><strong>{item.name}</strong><small>{item.detail}</small></span><span
        class="cx-graph"
        data-hot={(item.values.at(-1) ?? 0) >= threshold}
      >
        <Sparkline label={`Нагрузка ${item.name}, %`} values={item.values} />
      </span><b>{item.values.length ? item.values.at(-1) + "%" : "—"}</b>
    </button>{:else}Нет замеров{/each}
</div>
