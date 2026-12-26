<script lang="ts">
  import { Dialog } from "bits-ui";
  let {
    trigger,
    title,
    description,
    confirm,
    onconfirm,
  }: {
    trigger: string;
    title: string;
    description: string;
    confirm: string;
    onconfirm: () => void;
  } = $props();
</script>

<Dialog.Root>
  <Dialog.Trigger data-cx="button" data-variant="outline">
    {trigger}
  </Dialog.Trigger><Dialog.Portal>
    <Dialog.Overlay data-cx="overlay" /><Dialog.Content data-cx="dialog">
      <Dialog.Title>{title}</Dialog.Title><Dialog.Description>
        {description}
      </Dialog.Description><Dialog.Close
        data-cx="button"
        data-variant="outline"
      >
        Отмена
      </Dialog.Close>
      <Dialog.Close data-cx="button" data-variant="danger" onclick={onconfirm}>
        {confirm}
      </Dialog.Close>
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>
