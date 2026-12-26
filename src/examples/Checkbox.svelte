<script lang="ts">
  import { Checkbox } from "../lib";
  let checked = $state(true);
</script>

<Checkbox label="Запомнить выбор" bind:checked /><Checkbox
  label="Системная политика"
  disabled
/><output>checked = {String(checked)}</output>
