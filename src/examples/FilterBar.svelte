<script lang="ts">
  import { FilterBar } from "../lib";
  let value = $state("Все");
</script>

<FilterBar
  label="Статус"
  items={[
    { name: "Все", count: 19 },
    { name: "В сети", count: 12 },
  ]}
  bind:value
/>
