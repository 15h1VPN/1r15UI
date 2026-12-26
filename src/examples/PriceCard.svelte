<script lang="ts">
  import { PriceCard } from "../lib";
  let selected = $state(false);
</script>

<PriceCard
  name="Pro"
  price="490 ₽ / мес."
  features={["5 устройств", "200 ГБ"]}
  {selected}
  onselect={() => (selected = true)}
/>
