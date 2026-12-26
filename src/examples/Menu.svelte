<script lang="ts">
  import { Menu } from "../lib";
  let action = $state("Действия");
</script>

<Menu
  label={action}
  items={["Продлить", "Заморозить"]}
  onselect={(v) => (action = v)}
/>
