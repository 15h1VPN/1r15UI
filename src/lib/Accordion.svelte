<script lang="ts">
  let { items }: { items: { title: string; text: string }[] } = $props();
</script>

<div data-cx="box">
  {#each items as item}<details>
      <summary>{item.title}</summary>{item.text}
    </details>{/each}
</div>
