<script lang="ts">
  let {
    hops,
    onselect,
  }: {
    hops: { name: string; role: string; ms: number; alert?: boolean }[];
    onselect: (name: string) => void;
  } = $props();
</script>

<ol data-cx="route">
  {#each hops as hop}<li>
      <button
        type="button"
        data-alert={hop.alert}
        onclick={() => onselect(hop.name)}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="1.7"
          fill="none"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="7" rx="2" /><rect
            x="3"
            y="13"
            width="18"
            height="7"
            rx="2"
          /><path d="M6 7.5h3M6 16.5h3" />
        </svg><span>{hop.role}</span><b>{hop.name}</b><span>
          {hop.ms} мс{hop.alert ? " · CPU ↑" : ""}
        </span>
      </button>
    </li>{:else}<li>Маршрут не задан</li>{/each}
</ol>
