<script lang="ts">
  let { used, limit }: { used: number; limit: number | null } = $props();
</script>

<div data-cx="box">
  <b>
    {used} ГБ / {limit === null ? "∞" : limit + " ГБ"}
  </b>{#if limit !== null}<progress
      aria-label="Трафик"
      value={Math.min(used, limit)}
      max={Math.max(1, limit)}
    ></progress>{#if used > limit}<span data-tone="error">
        Превышение: {used - limit} ГБ
      </span>{/if}{/if}
</div>
