<script lang="ts">
  import type { Snippet } from "svelte";
  let {
    tone = "neutral",
    children,
  }: { tone?: "ok" | "error" | "neutral"; children: Snippet } = $props();
</script>

<span data-cx="status" data-tone={tone}>{@render children()}</span>
