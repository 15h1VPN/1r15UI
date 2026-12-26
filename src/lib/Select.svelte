<script lang="ts">
  let {
    label,
    options,
    value = $bindable(""),
  }: { label: string; options: string[]; value: string } = $props();
</script>

<label data-cx="field">
  {label}<select bind:value>
    {#each options as o}<option>{o}</option>{/each}
  </select>
</label>
