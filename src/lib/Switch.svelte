<script lang="ts">
  import { Switch } from "bits-ui";
  let {
    label,
    checked = $bindable(false),
    disabled = false,
  }: { label: string; checked?: boolean; disabled?: boolean } = $props();
</script>

<label data-cx="control">
  <Switch.Root aria-label={label} bind:checked {disabled}>
    <Switch.Thumb />
  </Switch.Root>{label}
</label>
