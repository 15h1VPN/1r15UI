<script lang="ts">
  let {
    label,
    options,
    value = $bindable(""),
  }: { label: string; options: string[]; value?: string } = $props();
  const uid = $props.id();
</script>

<label data-cx="field">
  {label}<input list={uid} bind:value /><datalist id={uid}>
    {#each options as o}<option value={o}></option>{/each}
  </datalist>
</label>
