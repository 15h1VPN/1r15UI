<script lang="ts">
  import Button from "./Button.svelte";
  let {
    name,
    price,
    features,
    selected,
    onselect,
  }: {
    name: string;
    price: string;
    features: string[];
    selected: boolean;
    onselect: () => void;
  } = $props();
</script>

<div data-cx="box" data-design="PriceCard">
  <div class="cx-row"><b>{name}</b>{price}</div>
  <ul>
    {#each features as f}<li>{f}</li>{/each}
  </ul>
  <Button disabled={selected} onclick={onselect}>
    {selected ? "Выбрано" : "Выбрать тариф"}
  </Button>
</div>
