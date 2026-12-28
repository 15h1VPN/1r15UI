<script lang="ts">
  import { Combobox as List } from "bits-ui";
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
    value?: string;
  } = $props();

  const uid = $props.id();
  let open = $state(false);
  let input = $state("");
  let selected = $state("");
  $effect(() => {
    if (!open) input = "";
  });
  const items = $derived(
    options.filter((o) => o.toLowerCase().includes(input.trim().toLowerCase())),
  );
</script>

<div data-cx="field">
  <label for={uid}>{label}</label>
  <List.Root
    type="single"
    {disabled}
    bind:open
    inputValue={value}
    bind:value={selected}
    onValueChange={(v) => {
      if (v) value = v;
    }}
  >
    <div class="cx-combo">
      <List.Input
        id={uid}
        aria-label={label}
        {placeholder}
        oninput={(e) => {
          input = value = e.currentTarget.value;
          selected = "";
          open = true;
        }}
      /><List.Trigger aria-label={`Варианты: ${label}`} class="cx-caret" />
    </div>
    <List.Portal>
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
