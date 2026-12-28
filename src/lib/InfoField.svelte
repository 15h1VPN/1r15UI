<script lang="ts">
  let { label, value }: { label: string; value: string | number } = $props();
</script>

<dl data-cx="info">
  <dt>{label}</dt>
  <dd>{value ?? "—"}</dd>
</dl>
