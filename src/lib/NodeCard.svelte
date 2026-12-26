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
  {#if online}Задержка {latency} мс · CPU {load}%<meter
      aria-label="CPU"
      min="0"
      max="100"
      value={load}
    ></meter>{/if}
</div>
