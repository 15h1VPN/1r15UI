<script lang="ts">
  import { Range } from "../lib";
  let value = $state(3);
</script>

<Range label="Устройства" min={1} max={10} bind:value />
