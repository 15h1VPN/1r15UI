<script lang="ts">
  import { Select } from "../lib";
  let value = $state("Финляндия");
</script>

<Select
  label="Регион"
  options={["Финляндия", "Германия", "Нидерланды"]}
  bind:value
/>
