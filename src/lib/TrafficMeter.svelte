<script lang="ts">
  let { used, limit }: { used: number; limit: number | null } = $props();
</script>

<div data-cx="box">
  <b>
    {used} ГБ / {limit === null ? "∞" : limit + " ГБ"}
  </b>{#if limit !== null}<div
      class="cx-bar"
      role="progressbar"
      aria-label="Трафик"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow={Math.max(
        0,
        Math.min(100, (used * 100) / Math.max(1, limit)),
      )}
    >
      <i
        style:transform={`scaleX(${Math.max(0, Math.min(100, (used * 100) / Math.max(1, limit))) / 100})`}
      ></i>
    </div>
    {#if used > limit}<span data-tone="error">
        Превышение: {used - limit} ГБ
      </span>{/if}{/if}
</div>
