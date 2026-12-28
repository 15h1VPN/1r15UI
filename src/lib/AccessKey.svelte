<script lang="ts">
  import CopyField from "./CopyField.svelte";
  let { value }: { value: string } = $props();
</script>

<CopyField {value} secret />
