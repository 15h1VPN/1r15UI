<script lang="ts">
  import { TrafficChart } from "../lib";
</script>

<TrafficChart
  unit="ГБ"
  points={[
    { label: "Пн", value: 30 },
    { label: "Вт", value: 57 },
    { label: "Ср", value: 38 },
    { label: "Чт", value: 77 },
    { label: "Пт", value: 43 },
    { label: "Сб", value: 88 },
    { label: "Вс", value: 45 },
  ]}
/>
