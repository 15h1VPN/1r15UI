<script lang="ts">
  let { available, held }: { available: string; held: string } = $props();
</script>

<div data-cx="box" data-design="Balance">
  <div class="cx-row">Доступно <b>{available}</b></div>
  <div class="cx-row">В резерве <span>{held}</span></div>
</div>
