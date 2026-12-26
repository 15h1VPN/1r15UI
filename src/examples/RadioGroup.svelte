<script lang="ts">
  import { RadioGroup } from "../lib";
  let value = $state("Финляндия");
</script>

<RadioGroup
  label="Регион"
  options={["Финляндия", "Германия", "Нидерланды"]}
  bind:value
/>
