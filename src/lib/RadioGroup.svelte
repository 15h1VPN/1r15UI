<script lang="ts">
  let {
    label,
    options,
    value = $bindable(""),
  }: { label: string; options: string[]; value: string } = $props();
</script>

<fieldset data-cx="box">
  <legend>{label}</legend>{#each options as o}<label class="cx-row">
      <input type="radio" bind:group={value} value={o} />{o}
    </label>{/each}
</fieldset>
