<script lang="ts">
  import Button from "./Button.svelte";
  import TrafficMeter from "./TrafficMeter.svelte";
  let {
    plan,
    end,
    used,
    limit,
    onrenew,
  }: {
    plan: string;
    end: string;
    used: number;
    limit: number | null;
    onrenew: () => void;
  } = $props();
</script>

<div data-cx="box" data-design="SubscriptionCard">
  <div class="cx-row"><b>{plan}</b>До {end}</div>
  <TrafficMeter {used} {limit} /><Button onclick={onrenew}>Продлить</Button>
</div>
