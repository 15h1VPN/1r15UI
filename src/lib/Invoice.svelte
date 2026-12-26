<script lang="ts">
  import PaymentStatus from "./PaymentStatus.svelte";
  let {
    number,
    amount,
    state,
  }: {
    number: string;
    amount: string;
    state: "pending" | "paid" | "failed" | "refunded";
  } = $props();
</script>

<div data-cx="box" data-design="Invoice">
  <div class="cx-row">№ {number}<PaymentStatus {state} /><b>{amount}</b></div>
</div>
