<script lang="ts">
  import Input from "./Input.svelte";
  let { columns, rows }: { columns: string[]; rows: string[][] } = $props();
  let query = $state(""),
    sort = $state(0),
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
  <Input label="Поиск" bind:value={query} />
  <div class="cx-scroll">
    <table>
      <thead>
        <tr>
          {#each columns as c, i}<th
              aria-sort={sort !== i ? "none" : asc ? "ascending" : "descending"}
            >
              <button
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
        {#each filtered as row}<tr>
            {#each row as cell}<td>{cell}</td>{/each}
          </tr>{:else}<tr>
            <td colspan={columns.length}>Нет совпадений</td>
          </tr>{/each}
      </tbody>
    </table>
  </div>
</div>
