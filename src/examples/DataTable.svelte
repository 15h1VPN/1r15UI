<script lang="ts">
  import { DataTable, Segmented } from "../lib";
  let mode = $state("Данные");
</script>

<Segmented
  label="Состояние таблицы"
  options={["Данные", "Загрузка", "Пусто", "Сбой"]}
  bind:value={mode}
/>

<DataTable
  columns={["Клиент", "Тариф", "Дней"]}
  error={mode === "Сбой" ? "Нет соединения" : ""}
  loading={mode === "Загрузка"}
  rows={mode === "Пусто"
    ? []
    : [
        ["aki", "Pro", "30"],
        ["luna", "Solo", "7"],
        ["neo", "Pro", "14"],
      ]}
/>
