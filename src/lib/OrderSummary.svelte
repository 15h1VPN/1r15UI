<script lang="ts">
  let { subtotal, discount }: { subtotal: number; discount: number } = $props();
  const rub = (v: number) =>
    new Intl.NumberFormat("ru-RU", {
      style: "currency",
      currency: "RUB",
    }).format(v / 100);
</script>

<div data-cx="box" data-design="OrderSummary">
  {#if Number.isSafeInteger(subtotal) && Number.isSafeInteger(discount) && subtotal >= discount && discount >= 0}<div
      class="cx-row"
    >
      Тариф <span>{rub(subtotal)}</span>
    </div>
    <div class="cx-row">Скидка <span>−{rub(discount)}</span></div>
    <div class="cx-row">
      Итого <b>{rub(subtotal - discount)}</b>
    </div>{:else}Проверьте суммы{/if}
</div>
