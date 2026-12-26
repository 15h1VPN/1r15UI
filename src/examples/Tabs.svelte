<script lang="ts">
  import { Tabs } from "../lib";
  let value = $state("status");
</script>

{#snippet status()}Соединение отключено{/snippet}{#snippet log()}Журнал пуст{/snippet}
<Tabs
  label="Соединение"
  bind:value
  items={[
    { id: "status", title: "Статус", content: status },
    { id: "log", title: "События", content: log },
  ]}
/>
