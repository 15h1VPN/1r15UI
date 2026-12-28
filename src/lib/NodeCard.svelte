<script lang="ts">
  import EntityCard from "./EntityCard.svelte";
  import InfoField from "./InfoField.svelte";
  import Status from "./Status.svelte";
  import Sparkline from "./Sparkline.svelte";
  import type { Snippet } from "svelte";
  let {
    name,
    online,
    load,
    latency,
    subtitle,
    trend,
    threshold = 80,
    actions,
  }: {
    name: string;
    online: boolean;
    load: number;
    latency: number;
    subtitle?: string;
    trend?: number[];
    threshold?: number;
    actions?: Snippet;
  } = $props();
  const busy = $derived(load >= threshold);
</script>

<EntityCard title={name} {subtitle} {actions}>
  {#snippet status()}<Status tone={!online || busy ? "error" : "ok"}>
      {!online ? "Офлайн" : busy ? "Перегрузка" : "В сети"}
    </Status>{/snippet}
  {#if online}<div class="cx-node" data-hot={busy}>
      <InfoField
        label="Задержка"
        value={`${latency} мс`}
      />{#if trend}<Sparkline label="CPU" values={trend} />{/if}<InfoField
        label="CPU"
        value={`${load}%`}
      />
      <div
        class="cx-bar"
        role="meter"
        aria-label="CPU"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={load}
      >
        <i style:transform={`scaleX(${Math.max(0, Math.min(100, load)) / 100})`}
        ></i>
      </div>
    </div>{:else}Метрики недоступны{/if}
</EntityCard>
