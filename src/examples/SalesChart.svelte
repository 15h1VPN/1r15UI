<script lang="ts">
  import { SalesChart } from "../lib";
</script>

<SalesChart
  unit="₽"
  points={[
    { label: "Пн", value: 3240 },
    { label: "Вт", value: 2300 },
    { label: "Ср", value: 4850 },
    { label: "Чт", value: 2500 },
    { label: "Пт", value: 1280 },
    { label: "Сб", value: 3800 },
    { label: "Вс", value: 5900 },
  ]}
/>
