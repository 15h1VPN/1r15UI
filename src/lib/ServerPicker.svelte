<script lang="ts">
  let {
    nodes,
    value = $bindable(),
  }: {
    nodes: { id: string; name: string; ms: number | null }[];
    value: string;
  } = $props();
</script>

<div data-cx="box">
  {#each nodes as node}<button
      type="button"
      class="cx-choice"
      disabled={node.ms === null}
      aria-pressed={value === node.id}
      onclick={() => (value = node.id)}
    >
      {node.name} · {node.ms === null ? "Офлайн" : node.ms + " мс"}
    </button>{:else}Нет серверов{/each}
</div>
