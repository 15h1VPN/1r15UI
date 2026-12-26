<script lang="ts">
  import { SubscriptionCard } from "../lib";
  let end = $state("15.01.2027");
</script>

<SubscriptionCard
  plan="Pro"
  {end}
  used={36}
  limit={200}
  onrenew={() => (end = "15.02.2027")}
/>
