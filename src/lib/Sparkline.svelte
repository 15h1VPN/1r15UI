<script lang="ts">
  let { label, values }: { label: string; values: number[] } = $props();
  const min = $derived(Math.min(...values)),
    span = $derived(Math.max(...values) - min);
  const line = $derived(
    values
      .map(
        (v, i) =>
          `${1 + (98 * i) / Math.max(values.length - 1, 1)},${span ? 26 - (24 * (v - min)) / span : 14}`,
      )
      .join(" "),
  );
</script>

{#if values.length > 1}<svg
    class="cx-spark"
    viewBox="0 0 100 28"
    role="img"
    aria-label={`${label}: ${values.join(", ")}`}
  >
    <polygon
      points={`1,28 ${line} 99,28`}
      fill="currentColor"
      opacity=".1"
    /><polyline
      points={line}
      fill="none"
      stroke="currentColor"
      stroke-width="1.7"
    />
  </svg>{:else}{values[0] ?? "—"}{/if}
