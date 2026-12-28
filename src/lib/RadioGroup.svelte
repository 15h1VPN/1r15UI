<script lang="ts">
  const group = $props.id();
  let {
    label,
    options,
    value = $bindable(""),
  }: {
    label: string;
    options: (string | { id: string; label: string; detail?: string })[];
    value: string;
  } = $props();
</script>

<fieldset data-cx="box">
  <legend>{label}</legend>{#each options as o}<label class="cx-row">
      <input
        type="radio"
        name={group}
        bind:group={value}
        value={typeof o === "string" ? o : o.id}
      />{typeof o === "string"
        ? o
        : o.label}{#if typeof o !== "string" && o.detail}<b>{o.detail}</b>{/if}
    </label>{/each}
</fieldset>
