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
  {label}<input type="range" {min} {max} bind:value /><output>{value}</output>
</label>
