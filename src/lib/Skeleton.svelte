<script lang="ts">
  let { rows }: { rows: number } = $props();
</script>

<div data-cx="box" role="status" aria-label="Загрузка">
  {#each Array.from({ length: Math.min(20, rows) }) as _}<div
      class="cx-placeholder"
    ></div>{/each}
</div>
