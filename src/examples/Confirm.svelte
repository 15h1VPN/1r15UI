<script lang="ts">
  import { Confirm } from "../lib";
  let result = $state("");
</script>

<Confirm
  trigger="Сбросить настройки"
  title="Сбросить настройки?"
  description="Это демонстрация. Ваши настройки не изменятся."
  confirm="Сбросить"
  onconfirm={() => (result = "Настройки сброшены")}
/><output>{result}</output>
