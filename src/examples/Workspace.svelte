<script lang="ts">
  import { Workspace, Button } from "../lib";
</script>

<Workspace title="Команда">
  {#snippet actions()}<Button>Добавить</Button>{/snippet}
  <p>Список участников</p>
  {#snippet inspector()}Права доступа{/snippet}
</Workspace>
