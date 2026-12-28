<script lang="ts">
  import { Select as List } from "bits-ui";
  let {
    disabled = false,
    placeholder = "Выберите…",
    label,
    options,
    value = $bindable(""),
  }: {
    disabled?: boolean;
    placeholder?: string;
    label: string;
    options: string[];
    value: string;
  } = $props();
  const uid = $props.id();
  let open = $state(false);
  const items = $derived(options);
</script>

<div data-cx="field">
  <label for={uid}>{label}</label>
  <List.Root type="single" {disabled} bind:open bind:value>
    <List.Trigger id={uid} aria-label={label} class="cx-select">
      {value || placeholder}<i class="cx-caret" aria-hidden="true"></i>
    </List.Trigger><List.Portal>
      <List.Content
        data-cx="options"
        sideOffset={5}
        collisionPadding={10}
        preventScroll={false}
      >
        <List.Viewport>
          {#each items as item (item)}<List.Item value={item} label={item}>
              {item}
            </List.Item>{:else}<div role="status">Нет совпадений</div>{/each}
        </List.Viewport>
      </List.Content>
    </List.Portal>
  </List.Root>
</div>
