<script lang="ts">
  let { events }: { events: { time: string; node: string; event: string }[] } =
    $props();
</script>

<div data-cx="box">
  {#each events as e}<div class="cx-row">
      <span>{e.time}</span><b>{e.node}</b>{e.event}
    </div>{:else}Нет событий{/each}
</div>
