<script lang="ts">
  import { Tabs } from "bits-ui";
  import type { Snippet } from "svelte";
  let {
    items,
    value = $bindable(),
    label,
  }: {
    label: string;
    value?: string;
    items: { id: string; title: string; content: Snippet }[];
  } = $props();
</script>

<Tabs.Root data-cx="tabs" bind:value>
  <Tabs.List aria-label={label}>
    {#each items as item (item.id)}<Tabs.Trigger value={item.id}>
        {item.title}
      </Tabs.Trigger>{/each}
  </Tabs.List>{#each items as item (item.id)}<Tabs.Content value={item.id}>
      {@render item.content()}
    </Tabs.Content>{/each}
</Tabs.Root>
