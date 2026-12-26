<script lang="ts">
  let {
    label,
    value,
    change,
  }: { label: string; value: string; change: number } = $props();
</script>

<div data-cx="box" data-design="Metric">
  {label}
  <div class="cx-row">
    <b>{value}</b><span>{change > 0 ? "+" : ""}{change}%</span>
  </div>
</div>
