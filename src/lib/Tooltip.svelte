<script lang="ts">
  import { Tooltip } from "bits-ui";
  let { label, text }: { label: string; text: string } = $props();
</script>

<Tooltip.Provider>
  <Tooltip.Root>
    <Tooltip.Trigger data-cx="button" data-variant="outline">
      {label}
    </Tooltip.Trigger><Tooltip.Portal>
      <Tooltip.Content data-cx="float">{text}</Tooltip.Content>
    </Tooltip.Portal>
  </Tooltip.Root>
</Tooltip.Provider>
