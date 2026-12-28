<script lang="ts">
  import type { Snippet } from "svelte";
  let {
    title,
    hint,
    children,
  }: { title: string; hint: string; children: Snippet } = $props();
</script>

<div data-cx="setting">
  <div>
    <strong>{title}</strong>
    <p>{hint}</p>
  </div>
  <div>{@render children()}</div>
</div>
