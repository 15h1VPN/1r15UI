<script lang="ts">
  import Sparkline from "./Sparkline.svelte";
  let {
    label,
    value,
    change,
    trend,
    hint,
    tone = "ok",
  }: {
    label: string;
    value: string;
    change?: number;
    trend?: number[];
    hint?: string;
    tone?: "ok" | "error" | "info";
  } = $props();
</script>

<div data-cx="metric" data-tone={tone}>
  <div>{label}</div>
  <div>
    <strong>{value}</strong>{#if trend}<Sparkline {label} values={trend} />{/if}
  </div>
  {#if change !== undefined}<small>
      {change > 0 ? "+" : ""}{change}%
    </small>{/if}{#if hint}<small>{hint}</small>{/if}
</div>
