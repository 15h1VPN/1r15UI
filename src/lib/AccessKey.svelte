<script lang="ts">
  import Button from "./Button.svelte";
  let { value }: { value: string } = $props();
  let visible = $state(false);
  let status = $state("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      status = "Скопировано";
    } catch {
      status = "Не удалось скопировать";
    }
  }
</script>

<div data-cx="box">
  <div class="cx-row">
    <code>{visible ? value : "••••••••"}</code><Button
      variant="outline"
      onclick={() => (visible = !visible)}
    >
      {visible ? "Скрыть" : "Показать"}
    </Button><Button onclick={copy}>Копировать</Button>
  </div>
  <output>{status}</output>
</div>
