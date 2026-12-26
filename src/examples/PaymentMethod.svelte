<script lang="ts">
  import { PaymentMethod } from "../lib";
  let value = $state("a");
</script>

<PaymentMethod
  items={[
    { id: "a", label: "Карта", detail: "Банк" },
    { id: "b", label: "С баланса", detail: "900 ₽" },
  ]}
  bind:value
/>
