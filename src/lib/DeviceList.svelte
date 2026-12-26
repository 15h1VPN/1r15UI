<script lang="ts">
  import Confirm from "./Confirm.svelte";
  let {
    devices,
    onrevoke,
  }: {
    devices: { id: string; name: string }[];
    onrevoke: (id: string) => void;
  } = $props();
</script>

<div data-cx="box">
  {#each devices as d (d.id)}<div class="cx-row">
      {d.name}<Confirm
        trigger="Отключить"
        title="Отключить устройство?"
        description={d.name}
        confirm="Отключить"
        onconfirm={() => onrevoke(d.id)}
      />
    </div>{:else}Нет устройств{/each}
</div>
