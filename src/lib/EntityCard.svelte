<script lang="ts">
  import type { Snippet } from "svelte";
  let {
    title,
    subtitle,
    status,
    actions,
    children,
  }: {
    title: string;
    subtitle?: string;
    status?: Snippet;
    actions?: Snippet;
    children: Snippet;
  } = $props();
</script>

<article data-cx="entity">
  <header>
    <div>
      <strong>{title}</strong>{#if subtitle}<small>{subtitle}</small>{/if}
    </div>
    {@render status?.()}
  </header>
  <div>{@render children()}</div>
  {#if actions}<footer>{@render actions()}</footer>{/if}
</article>
