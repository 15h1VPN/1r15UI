<script lang="ts">
  import { ServerPicker } from "../lib";
  let value = $state("fi");
</script>

<ServerPicker
  nodes={[
    { id: "fi", name: "Helsinki", ms: 42 },
    { id: "de", name: "Berlin", ms: 51 },
    { id: "nl", name: "Amsterdam", ms: null },
  ]}
  bind:value
/>
