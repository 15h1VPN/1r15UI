<script lang="ts">
  import type { HTMLButtonAttributes } from "svelte/elements";
  let {
    variant = "primary",
    loading = false,
    disabled,
    children,
    type = "button",
    ...rest
  }: HTMLButtonAttributes & {
    variant?: "primary" | "outline" | "danger";
    loading?: boolean;
  } = $props();
</script>

<button
  data-cx="button"
  data-variant={variant}
  {type}
  disabled={disabled || loading}
  aria-busy={loading}
  {...rest}
>
  {#if loading}Подождите…{:else}{@render children?.()}{/if}
</button>
