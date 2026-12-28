<script lang="ts">
  let {
    label,
    min,
    max,
    value = $bindable(),
  }: {
    label: string;
    min: number;
    max: number;
    value: number | undefined;
  } = $props();
</script>

<label data-cx="field">
  {label}<input
    style:--fill={`${Math.max(0, Math.min(100, (100 * ((value ?? (min + max) / 2) - min)) / (max - min || 1)))}%`}
    type="range"
    {min}
    {max}
    bind:value
  /><output>{value}</output>
</label>
