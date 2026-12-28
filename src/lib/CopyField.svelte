<script lang="ts">
  import Button from "./Button.svelte";
  let { value, secret = false }: { value: string; secret?: boolean } = $props();
  let visible = $state(false);
  let status = $state("");
  $effect(() => {
    void value;
    void secret;
    visible = false;
    status = "";
  });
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
    <code>{!secret || visible ? value : "••••••••"}</code>{#if secret}<Button
        variant="outline"
        onclick={() => (visible = !visible)}
      >
        {visible ? "Скрыть" : "Показать"}
      </Button>{/if}<Button onclick={copy}>Копировать</Button>
  </div>
  <output>{status}</output>
</div>
