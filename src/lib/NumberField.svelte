<script lang="ts">
  let {
    label,
    min,
    max,
    value = $bindable(),
  }: {
    label: string;
    min: number;
    max: number;
    value: number | undefined;
  } = $props();
  const id = $props.id();
  function step(delta: number) {
    value = Math.max(
      min,
      Math.min(max, value === undefined ? min : value + delta),
    );
  }
</script>

<div data-cx="field">
  <label for={id}>{label}</label>
  <div class="cx-step">
    <button
      type="button"
      aria-label={`Уменьшить: ${label}`}
      disabled={value !== undefined && value <= min}
      onclick={() => step(-1)}
    >
      −
    </button><input {id} type="number" {min} {max} bind:value /><button
      type="button"
      aria-label={`Увеличить: ${label}`}
      disabled={value !== undefined && value >= max}
      onclick={() => step(1)}
    >
      +
    </button>
  </div>
</div>
