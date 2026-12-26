<script lang="ts">
  import { Popover } from "bits-ui";
  let { label, text }: { label: string; text: string } = $props();
</script>

<Popover.Root>
  <Popover.Trigger data-cx="button" data-variant="outline">
    {label}
  </Popover.Trigger><Popover.Portal>
    <Popover.Content data-cx="float">{text}</Popover.Content>
  </Popover.Portal>
</Popover.Root>
