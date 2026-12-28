<script lang="ts">
  import { LoadRanking } from "../lib";
  let selected = $state("");
</script>

<LoadRanking
  items={[
    { name: "Gamma", detail: "PL", values: [15, 30, 20, 45] },
    { name: "Delta", detail: "NL", values: [47, 21, 89] },
  ]}
  onselect={(v) => (selected = v)}
/><output>{selected}</output>
