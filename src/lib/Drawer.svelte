<script lang="ts">
  import { Dialog } from "bits-ui";
  let { label, title, text }: { label: string; title: string; text: string } =
    $props();
</script>

<Dialog.Root>
  <Dialog.Trigger data-cx="button" data-variant="outline">
    {label}
  </Dialog.Trigger><Dialog.Portal>
    <Dialog.Overlay data-cx="overlay" /><Dialog.Content data-cx="drawer">
      <Dialog.Title>{title}</Dialog.Title><Dialog.Description>
        {text}
      </Dialog.Description><Dialog.Close data-cx="button">Закрыть</Dialog.Close>
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>
