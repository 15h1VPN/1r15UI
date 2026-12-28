<script lang="ts">
  import Input from "./Input.svelte";
  import type { Snippet } from "svelte";
  let {
    columns,
    rows,
    cell,
    searchable = true,
    loading = false,
    error = "",
    label = "Данные",
    query = $bindable(""),
    selected,
  }: {
    query?: string;
    selected?: string;
    label?: string;
    error?: string;
    loading?: boolean;
    searchable?: boolean;
    cell?: Snippet<[string, string[], number]>;
    columns: string[];
    rows: string[][];
  } = $props();
  let sort = $state(0),
    asc = $state(true);
  let filtered = $derived(
    rows
      .filter((r) => r.join(" ").toLowerCase().includes(query.toLowerCase()))
      .sort(
        (a, b) =>
          (asc ? 1 : -1) *
          (a[sort] ?? "").localeCompare(b[sort] ?? "", "ru", { numeric: true }),
      ),
  );
</script>

<div data-cx="box">
  {#if searchable}<Input label="Поиск" bind:value={query} />{/if}
  <div class="cx-scroll">
    <table aria-label={label} aria-busy={loading}>
      <thead>
        <tr>
          {#each columns as c, i}<th
              aria-sort={sort !== i ? "none" : asc ? "ascending" : "descending"}
            >
              <button
                type="button"
                onclick={() => {
                  asc = sort === i ? !asc : true;
                  sort = i;
                }}
              >
                {c}
                {sort === i ? (asc ? "↑" : "↓") : "↕"}
              </button>
            </th>{/each}
        </tr>
      </thead><tbody>
        {#if error || loading}<tr>
            <td colspan={columns.length}>
              <span role={error ? "alert" : "status"}>
                {error || "Загрузка…"}
              </span>
            </td>
          </tr>{:else}{#each filtered as row}<tr
              data-current={selected === row[0]}
            >
              {#each row as text, i}<td>
                  {#if cell}{@render cell(text, row, i)}{:else}{text}{/if}
                </td>{/each}
            </tr>{:else}<tr>
              <td colspan={columns.length}>
                {query ? "Нет совпадений" : "Нет данных"}
              </td>
            </tr>{/each}{/if}
      </tbody>
    </table>
  </div>
</div>
