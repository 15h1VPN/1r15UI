<script lang="ts">
  import { NumberField } from "../lib";
  let value = $state(3);
</script>

<NumberField label="Устройства" min={1} max={10} bind:value />
