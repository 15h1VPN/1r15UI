<script lang="ts">
  import Button from "./Button.svelte";
  import Input from "./Input.svelte";
  let { onapply }: { onapply: (code: string) => Promise<string> } = $props();
  let code = $state(""),
    message = $state(""),
    busy = $state(false);
</script>

<div data-cx="box">
  <form
    onsubmit={async (e) => {
      e.preventDefault();
      if (!code.trim() || busy) return;
      busy = true;
      try {
        message = await onapply(code.trim());
      } catch {
        message = "Ошибка проверки";
      } finally {
        busy = false;
      }
    }}
  >
    <Input
      label="Промокод"
      bind:value={code}
      disabled={busy}
      oninput={() => (message = "")}
    /><Button type="submit" loading={busy} disabled={!code.trim()}>
      Применить
    </Button><output>{message}</output>
  </form>
</div>
