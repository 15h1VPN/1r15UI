<script lang="ts">
  let {
    name,
    online,
    load,
    latency,
  }: { name: string; online: boolean; load: number; latency: number } =
    $props();
</script>

<div data-cx="box" data-design="NodeCard">
  <div class="cx-row">
    <b>{name}</b><span data-tone={online ? "ok" : "error"}>
      {online ? "В сети" : "Офлайн"}
    </span>
  </div>
  {#if online}Задержка {latency} мс · CPU {load}%
    <div
      class="cx-bar"
      role="meter"
      aria-label="CPU"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow={Math.max(0, Math.min(100, load))}
    >
      <i style:transform={`scaleX(${Math.max(0, Math.min(100, load)) / 100})`}
      ></i>
    </div>{/if}
</div>
