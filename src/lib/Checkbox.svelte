<script lang="ts">
  import { Checkbox } from "bits-ui";
  let {
    label,
    checked = $bindable(false),
    disabled = false,
  }: { label: string; checked?: boolean; disabled?: boolean } = $props();
</script>

<label data-cx="control">
  <Checkbox.Root aria-label={label} bind:checked {disabled}>
    {checked ? "✓" : ""}
  </Checkbox.Root>{label}
</label>
