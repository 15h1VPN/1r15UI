<script lang="ts">
  import { Input } from "../lib";
  let address = $state("");
</script>

<Input
  label="Адрес сервера"
  placeholder="node.example.org"
  bind:value={address}
  error={!address.trim() ? "Введите адрес" : undefined}
/><Input label="Протокол" value="VLESS" disabled />
