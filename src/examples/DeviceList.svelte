<script lang="ts">
  import { DeviceList } from "../lib";
  let devices = $state([
    { id: "a", name: "Pixel 9" },
    { id: "b", name: "MacBook" },
  ]);
</script>

<DeviceList
  {devices}
  onrevoke={(id) => (devices = devices.filter((d) => d.id !== id))}
/>
