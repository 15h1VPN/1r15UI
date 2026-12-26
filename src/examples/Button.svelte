<script lang="ts">
  import { Button } from "../lib";
  let busy = $state(false);
  let message = $state("");
  function save() {
    busy = true;
    message = "";
    setTimeout(() => {
      busy = false;
      message = "Сохранено в демо";
    }, 750);
  }
</script>

<div class="actions">
  <Button loading={busy} onclick={save}>Сохранить</Button><Button
    disabled={busy}
    variant="outline"
    onclick={() => (message = "Отменено")}
  >
    Отмена
  </Button><Button
    disabled={busy}
    variant="danger"
    onclick={() => (message = "Пример удалён")}
  >
    Удалить
  </Button><Button disabled>Недоступно</Button><Button loading>Загрузка</Button>
</div>
<output>{message}</output>
