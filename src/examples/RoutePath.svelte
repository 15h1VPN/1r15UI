<script lang="ts">
  import { RoutePath } from "../lib";
  let selected = $state("");
</script>

<RoutePath
  hops={[
    { name: "Gamma", role: "Вход", ms: 12 },
    { name: "Beta", role: "Выход", ms: 16 },
  ]}
  onselect={(v) => (selected = v)}
/><output>{selected}</output>
