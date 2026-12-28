<script lang="ts">
  import type { Snippet } from "svelte";
  let {
    title,
    actions,
    children,
    inspector,
  }: {
    title: string;
    actions?: Snippet;
    children: Snippet;
    inspector?: Snippet;
  } = $props();
</script>

<section data-cx="workspace" aria-label={title}>
  <header>
    <h2>{title}</h2>
    {@render actions?.()}
  </header>
  <div class="cx-panes">
    <div>{@render children()}</div>
    {#if inspector}<aside>{@render inspector()}</aside>{/if}
  </div>
</section>
