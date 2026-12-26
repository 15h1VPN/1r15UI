<script lang="ts">
  import { Iris, Button } from "../lib";
  const states = ["off", "sync", "on"] as const;
  let state = $state<(typeof states)[number]>("on");
</script>

<Iris {state} />
<div class="actions">
  {#each states as option}<Button
      variant={state === option ? "primary" : "outline"}
      aria-pressed={state === option}
      onclick={() => (state = option)}
    >
      {option}
    </Button>{/each}
</div>
