<script lang="ts">
  import { Segmented } from "../lib";
  let value = $state("День");
</script>

<Segmented
  label="Период"
  options={["День", "Неделя", "Месяц"]}
  bind:value
/><output>{value}</output>
