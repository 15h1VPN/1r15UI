<script lang="ts">
  let {
    points,
    unit,
  }: { points: { label: string; value: number }[]; unit: string } = $props();
  let selected = $state(0);
  let peak = $derived(points.reduce((m, p) => Math.max(m, p.value), 1));
</script>

<div data-cx="box" data-design="TrafficChart">
  <div class="cx-chart">
    {#each points as pt, i}<button
        type="button"
        aria-label={`${pt.label}: ${pt.value} ${unit}`}
        aria-pressed={i === selected}
        onclick={() => (selected = i)}
      >
        <i style:height={Math.max(1, (pt.value / peak) * 104) + "px"}
        ></i>{pt.label}
      </button>{:else}Нет данных{/each}
  </div>
  {#if points[selected]}<output>
      {points[selected].label} · {points[selected].value}
      {unit}
    </output>{/if}
</div>
