<script lang="ts">
  let {
    items,
    value = $bindable(),
  }: { items: { id: string; label: string; detail: string }[]; value: string } =
    $props();
</script>

<fieldset data-cx="box">
  <legend>Способ оплаты</legend>{#each items as item}<label class="cx-row">
      <input type="radio" bind:group={value} value={item.id} />{item.label}<b>
        {item.detail}
      </b>
    </label>{/each}
</fieldset>
