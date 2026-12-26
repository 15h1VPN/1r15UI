<script lang="ts">
  import type { HTMLInputAttributes } from "svelte/elements";
  const uid = $props.id();
  let {
    label,
    error,
    value = $bindable(""),
    id = uid,
    ...rest
  }: Omit<HTMLInputAttributes, "value" | "type"> & {
    label: string;
    error?: string;
    value?: string;
  } = $props();
</script>

<label data-cx="field">
  {label}<input
    {id}
    bind:value
    aria-invalid={!!error}
    aria-describedby={error ? id + "-error" : undefined}
    {...rest}
  />{#if error}<span role="alert" id={id + "-error"}>{error}</span>{/if}
</label>
