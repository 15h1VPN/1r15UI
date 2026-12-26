<script lang="ts">
  import { BillingPeriod } from "../lib";
  let value = $state("a");
</script>

<BillingPeriod
  items={[
    { id: "a", label: "Месяц", detail: "490 ₽" },
    { id: "b", label: "Год", detail: "4 900 ₽" },
  ]}
  bind:value
/>
