<script lang="ts">
  import { Switch } from "../lib";
  let checked = $state(false);
</script>

<Switch label="Автовыбор сервера" bind:checked /><Switch
  label="Шифрование"
  checked
  disabled
/><output>checked = {String(checked)}</output>
