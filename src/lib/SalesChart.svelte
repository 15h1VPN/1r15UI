<script lang="ts">
  import TrafficChart from "./TrafficChart.svelte";
  let {
    points,
    unit,
  }: { points: { label: string; value: number }[]; unit: string } = $props();
  const total = $derived(points.reduce((sum, p) => sum + p.value, 0));
</script>

<div data-cx="box">
  <div class="cx-row">
    Продажи за период<b>
      {total.toLocaleString("ru-RU", { maximumFractionDigits: 2 })}
      {unit}
    </b>
  </div>
  <TrafficChart {points} {unit} />
</div>
