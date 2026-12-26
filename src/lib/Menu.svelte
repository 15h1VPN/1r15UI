<script lang="ts">
  import { DropdownMenu } from "bits-ui";
  let {
    label,
    items,
    onselect,
  }: { label: string; items: string[]; onselect: (value: string) => void } =
    $props();
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger data-cx="button" data-variant="outline">
    {label}
  </DropdownMenu.Trigger><DropdownMenu.Portal>
    <DropdownMenu.Content data-cx="float">
      {#each items as item}<DropdownMenu.Item onclick={() => onselect(item)}>
          {item}
        </DropdownMenu.Item>{/each}
    </DropdownMenu.Content>
  </DropdownMenu.Portal>
</DropdownMenu.Root>
