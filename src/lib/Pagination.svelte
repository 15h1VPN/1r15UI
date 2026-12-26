<script lang="ts">
  import Button from "./Button.svelte";
  let { page = $bindable(1), pages }: { page?: number; pages: number } =
    $props();
</script>

<div data-cx="box" class="cx-row">
  <Button
    variant="outline"
    aria-label="Назад"
    disabled={page <= 1}
    onclick={() => page--}
  >
    ←
  </Button><output>{page} / {pages}</output><Button
    variant="outline"
    aria-label="Вперёд"
    disabled={page >= pages}
    onclick={() => page++}
  >
    →
  </Button>
</div>
