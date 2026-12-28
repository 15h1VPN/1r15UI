<script lang="ts">
  import { Dialog } from "bits-ui";
  import type { Snippet } from "svelte";
  let {
    label,
    title,
    text,
    children,
  }: { children?: Snippet; label: string; title: string; text: string } =
    $props();
</script>

<Dialog.Root>
  <Dialog.Trigger data-cx="button" data-variant="outline">
    {label}
  </Dialog.Trigger><Dialog.Portal>
    <Dialog.Overlay data-cx="overlay" /><Dialog.Content data-cx="drawer">
      <Dialog.Title>{title}</Dialog.Title><Dialog.Description>
        {text}
      </Dialog.Description>{@render children?.()}<Dialog.Close data-cx="button">
        Закрыть
      </Dialog.Close>
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>
