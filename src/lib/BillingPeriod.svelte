<script lang="ts">
  import RadioGroup from "./RadioGroup.svelte";
  let {
    items,
    value = $bindable(),
  }: { items: { id: string; label: string; detail: string }[]; value: string } =
    $props();
</script>

<RadioGroup label="Срок подписки" options={items} bind:value />
