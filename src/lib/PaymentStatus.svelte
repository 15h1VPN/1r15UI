<script lang="ts">
  let { state }: { state: "pending" | "paid" | "failed" | "refunded" } =
    $props();
  const labels = {
    pending: "Ожидает оплаты",
    paid: "Оплачено",
    failed: "Ошибка оплаты",
    refunded: "Возврат",
  };
</script>

<div data-cx="box">
  <span
    role="status"
    data-tone={state === "paid" ? "ok" : state === "failed" ? "error" : "info"}
  >
    {labels[state]}
  </span>
</div>
