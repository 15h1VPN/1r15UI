<script lang="ts">
  let { end, now }: { end: string; now: string } = $props();
  let days = $derived(
    Math.ceil((Date.parse(end) - Date.parse(now)) / 86400000),
  );
</script>

<div data-cx="box">
  {#if Number.isFinite(days)}<span data-tone={days <= 0 ? "error" : "ok"}>
      {days <= 0 ? "Истекло" : "Осталось дней: " + days}
    </span>
    <p>{end}</p>{:else}Нет даты{/if}
</div>
