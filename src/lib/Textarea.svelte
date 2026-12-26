<script lang="ts">
  let {
    label,
    limit,
    value = $bindable(""),
  }: { label: string; limit: number; value?: string } = $props();
</script>

<label data-cx="field">
  {label}<textarea maxlength={limit} bind:value rows="3"></textarea><small>
    {value.length} / {limit}
  </small>
</label>
