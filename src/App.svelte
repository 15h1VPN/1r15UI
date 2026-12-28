<script lang="ts">
  import {
    RoutePath,
    LoadRanking,
    Metric,
    FilterBar,
    InfoField,
    SettingsRow,
    NodeCard,
    Select,
    Combobox,
    NumberField,
    Range,
    RadioGroup,
    Drawer,
    Status,
    Workspace,
    Segmented,
    DataTable,
    Sparkline,
    Iris,
    Switch,
    Button,
    Input,
    Confirm,
    Tabs,
    Checkbox,
  } from "./lib";
  let city = $state("Варшава"),
    node = $state("Gamma"),
    limit = $state(60),
    attempts = $state(3),
    mode = $state("Авто"),
    backup = $state(true);
  let name = $state("Private"),
    deleted = $state(false);
  import type { Component } from "svelte";
  const views = import.meta.glob("./examples/*.svelte", {
    import: "default",
    eager: true,
  }) as Record<string, Component>;
  const sources = import.meta.glob("./examples/*.svelte", {
    query: "?raw",
    import: "default",
    eager: true,
  }) as Record<string, string>;
  function source(id: string) {
    return sources[`./examples/${id}.svelte`].replace(
      '"../lib"',
      '"crystallix-ui";\n  import "crystallix-ui/iris.css"',
    );
  }
  let query = $state("");
  let filter = $state("Все узлы"),
    active = $state("Gamma"),
    compact = $state(true);
  const servers = [
    ["Gamma", "Варшава", "Вход", "12", "32"],
    ["Beta", "Варшава", "Выход", "16", "57"],
    ["Tetta", "Амстердам", "Вход", "28", "44"],
    ["Delta", "Амстердам", "Выход", "96", "89"],
  ];
  const history: Record<string, number[]> = {
    Gamma: [21, 13, 22, 18, 16, 30, 18, 17, 26, 32],
    Beta: [34, 28, 30, 41, 33, 45, 38, 51, 43, 57],
    Tetta: [31, 33, 28, 41, 18, 36, 33, 41, 28, 44],
    Delta: [21, 39, 33, 55, 59, 48, 68, 72, 65, 89],
  };
  let layout = $state("Таблица"),
    region = $state("Все города"),
    threshold = $state(80),
    screen = $state("Узлы");
  const cities = ["Все города", ...new Set(servers.map((r) => r[1]))];
  const issues = $derived(servers.filter((r) => Number(r[4]) >= threshold));
  const base = $derived(filter === "Все узлы" ? servers : issues);
  const inCity = (row: string[], c: string) => c === cities[0] || row[1] === c;
  const rows = $derived(base.filter((r) => inCity(r, region)));
  const selected = $derived(rows.find((r) => r[0] === active) ?? rows[0]);
  const avg = servers.reduce((n, r) => n + Number(r[3]), 0) / servers.length;
  const usage = history.Gamma.map((_, i) =>
    Math.round(
      servers.reduce((n, r) => n + history[r[0]][i], 0) / servers.length,
    ),
  );
  function inspect(id: string) {
    active = id;
    region = cities[0];
    filter = "Все узлы";
    layout = "Таблица";
    screen = "Узлы";
  }
  const examples = [
    {
      id: "RoutePath",
      group: "Интерфейс",
      note: "Путь соединения. Выберите узел для просмотра.",
    },
    {
      id: "LoadRanking",
      group: "Интерфейс",
      note: "Рейтинг по последнему замеру и история с отметкой порога.",
    },
    {
      id: "InfoField",
      group: "Интерфейс",
      note: "Пара ключ — значение для свойств объекта.",
    },
    {
      id: "SettingsRow",
      group: "Интерфейс",
      note: "Пояснение и управление настройкой в одной строке.",
    },
    {
      id: "EntityCard",
      group: "Интерфейс",
      note: "Объект со статусом, атрибутами и действиями.",
    },
    {
      id: "FilterBar",
      group: "Интерфейс",
      note: "Фильтры с числом совпадений.",
    },

    {
      id: "Workspace",
      group: "Интерфейс",
      note: "Каркас приложения с панелью действий и инспектором.",
    },
    { id: "Status", group: "Интерфейс", note: "Подпись состояния, не кнопка." },
    { id: "Sparkline", group: "Интерфейс", note: "Динамика в ячейке таблицы." },
    {
      id: "Segmented",
      group: "Интерфейс",
      note: "Переключение фильтра без смены экрана.",
    },
    {
      id: "CopyField",
      group: "Интерфейс",
      note: "Ссылка или секрет с копированием.",
    },

    {
      id: "Button",
      group: "Основа",
      note: "Основная, контурная и опасная кнопки. Попробуй сохранить.",
    },
    {
      id: "Input",
      group: "Основа",
      note: "Очисти поле, чтобы увидеть ошибку.",
    },
    {
      id: "Checkbox",
      group: "Основа",
      note: "Выбор опции. Пробел меняет состояние.",
    },
    {
      id: "Switch",
      group: "Основа",
      note: "Включение и выключение настройки.",
    },
    {
      id: "Confirm",
      group: "Основа",
      note: "Escape закрывает окно и возвращает фокус.",
    },
    {
      id: "Tabs",
      group: "Основа",
      note: "Переключай вкладки стрелками ← и →.",
    },
    {
      id: "Iris",
      group: "Основа",
      note: "Три состояния знака. Глитч отключается при ограничении движения.",
    },
    { id: "Select", group: "Управление", note: "Выбор из списка." },
    {
      id: "Combobox",
      group: "Управление",
      note: "Подсказки и свободный ввод.",
    },
    {
      id: "RadioGroup",
      group: "Управление",
      note: "Один вариант из нескольких.",
    },
    { id: "Range", group: "Управление", note: "Настраиваемый лимит." },
    { id: "NumberField", group: "Управление", note: "Настраиваемый лимит." },
    {
      id: "Textarea",
      group: "Управление",
      note: "Многострочный ввод со счётчиком.",
    },
    { id: "Accordion", group: "Управление", note: "Справка и ответы." },
    { id: "Popover", group: "Управление", note: "Подсказка по нажатию." },
    {
      id: "Menu",
      group: "Управление",
      note: "Действия с клавиатурной навигацией.",
    },
    {
      id: "Tooltip",
      group: "Управление",
      note: "Подсказка при фокусе или наведении.",
    },
    {
      id: "Drawer",
      group: "Управление",
      note: "Боковая панель с захватом фокуса.",
    },
    { id: "Alert", group: "Управление", note: "Ошибки и уведомления." },
    {
      id: "Skeleton",
      group: "Управление",
      note: "Загрузка списка без мерцания.",
    },
    { id: "Pagination", group: "Управление", note: "Навигация по страницам." },
    { id: "DataTable", group: "Управление", note: "Поиск и сортировка строк." },
    { id: "NodeCard", group: "Сеть", note: "Состояние и нагрузка ноды." },
    {
      id: "TrafficMeter",
      group: "Сеть",
      note: "Расход и превышение квоты. null — без лимита.",
    },
    {
      id: "TrafficChart",
      group: "Сеть",
      note: "Выбери столбец для просмотра значения.",
    },
    {
      id: "DeviceList",
      group: "Сеть",
      note: "Отзыв доступа с подтверждением.",
    },
    {
      id: "AccessKey",
      group: "Сеть",
      note: "Скрыто до нажатия. Только демоданные.",
    },
    { id: "ConnectionLog", group: "Сеть", note: "История сессий." },
    {
      id: "ServerPicker",
      group: "Сеть",
      note: "Недоступные ноды исключены из выбора.",
    },
    { id: "Expiry", group: "Сеть", note: "Окончание доступа по времени UTC." },
    { id: "PriceCard", group: "Продажи", note: "Тариф, состав и выбор." },
    {
      id: "BillingPeriod",
      group: "Продажи",
      note: "Срок и стоимость подписки.",
    },
    {
      id: "PromoCode",
      group: "Продажи",
      note: "Введи IRIS для тестовой скидки.",
    },
    {
      id: "OrderSummary",
      group: "Продажи",
      note: "Суммы в копейках. Итог для предварительного просмотра.",
    },
    {
      id: "PaymentMethod",
      group: "Продажи",
      note: "Способ оплаты без сбора реквизитов.",
    },
    {
      id: "PaymentStatus",
      group: "Продажи",
      note: "Ожидание, успех, ошибка и возврат.",
    },
    {
      id: "Invoice",
      group: "Продажи",
      note: "Строка счёта с состоянием оплаты.",
    },
    { id: "Balance", group: "Продажи", note: "Доступный баланс и резерв." },
    {
      id: "SalesChart",
      group: "Продажи",
      note: "Выбери столбец для просмотра значения.",
    },
    {
      id: "Metric",
      group: "Продажи",
      note: "Сравнение с предыдущим периодом.",
    },
    { id: "ReferralLink", group: "Продажи", note: "Копирование приглашения." },
    {
      id: "SubscriptionCard",
      group: "Продажи",
      note: "Сводка подписки и действие продления.",
    },
  ].map((e) => ({ ...e, view: views[`./examples/${e.id}.svelte`] }));
  const filtered = $derived(
    examples.filter((e) =>
      `${e.group} ${e.id} ${e.note}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    ),
  );
  const groups = [...new Set(examples.map((e) => e.group))];
  let copied = $state("");
  async function copy(code: string, id: string) {
    try {
      await navigator.clipboard.writeText(code);
      copied = id;
    } catch {
      copied = "error" + id;
    }
  }
  function stored(key: string) {
    try {
      return localStorage.getItem("cx:" + key);
    } catch {
      return null;
    }
  }
  let glitch = $state(stored("glitch") === "true");
  let palette = $state<{ name: string; hex: string }[]>([]);
  $effect(() => {
    const root = document.documentElement;
    root.dataset.cxGlitch = String(glitch);
    root.dataset.cxDensity = compact ? "compact" : "normal";
    try {
      localStorage.setItem("cx:glitch", String(glitch));
    } catch {
      /* Storage is optional in private windows. */
    }
    palette = [
      "bg",
      "panel",
      "fg",
      "muted",
      "line",
      "acid",
      "optic",
      "divider",
      "pink",
      "error",
    ].map((name) => ({
      name,
      hex: getComputedStyle(document.documentElement)
        .getPropertyValue("--cx-" + name)
        .trim(),
    }));
  });
</script>

<div class="shell">
  <header id="top">
    <a class="brand" href="#workspace"><i></i>1r15UI</a>
    <nav>
      <a href="#catalog">Каталог</a><a href="#tokens">Токены</a><a
        href="https://github.com/15h1VPN/1r15UI"
      >
        GitHub ↗
      </a>
    </nav>
    <div class="row">
      <Switch label="Плотно" bind:checked={compact} /><Switch
        label="Глитчи"
        bind:checked={glitch}
      />
    </div>
  </header>
  <main>
    <div class="intro" id="workspace">
      <div class="mast">
        <div class="mark">
          <Iris />
          <div>
            <h1>Инфраструктура</h1>
            <small>15h1VPN · демоданные</small>
          </div>
        </div>
        <Segmented
          label="Раздел"
          options={["Обзор", "Узлы", "Нагрузка"]}
          bind:value={screen}
        />
      </div>
      <div class="stats">
        <Metric
          label="Узлы в сети"
          value={`${servers.length}`}
          hint={`${cities.length - 1} города · WireGuard`}
        /><Metric
          label="Средняя задержка"
          value={`${avg} мс`}
          tone="info"
          hint="По всем узлам"
        /><Metric
          label="Средняя нагрузка"
          value={`${usage.at(-1)}%`}
          trend={usage}
          tone={issues.length ? "error" : "ok"}
          hint={`Выше порога: ${issues.length}`}
        />
      </div>
      {#if screen === "Узлы"}
        {#snippet detail()}{#if selected}{@render card(
              selected,
            )}{/if}{/snippet}<Workspace
          title="Узлы сети"
          inspector={layout === "Таблица" && selected ? detail : undefined}
        >
          {#snippet actions()}<Segmented
              label="Вид"
              options={["Таблица", "Карточки"]}
              bind:value={layout}
            />{/snippet}
          <div class="filters">
            <FilterBar
              label="Город"
              items={cities.map((name) => ({
                name,
                count: base.filter((r) => inCity(r, name)).length,
              }))}
              bind:value={region}
            /><Segmented
              label="Фильтр узлов"
              options={["Все узлы", "Проблемные"]}
              bind:value={filter}
            />
          </div>
          {#if !rows.length}<div class="blank" role="status">
              Нет узлов по этим условиям <Button
                variant="outline"
                onclick={() => {
                  region = cities[0];
                  filter = "Все узлы";
                }}
              >
                Сбросить фильтры
              </Button>
            </div>
          {:else if layout === "Карточки"}<div class="cards">
              {#each rows as row}{@render card(row)}{/each}
            </div>{:else}
            <DataTable
              label="Узлы"
              columns={["Узел", "Город", "Роль", "RTT", "CPU"]}
              {rows}
              selected={selected[0]}
              searchable={false}
            >
              {#snippet cell(text, row, i)}{#if i === 0}<button
                    type="button"
                    class="pick"
                    aria-pressed={selected[0] === text}
                    onclick={() => (active = text)}
                  >
                    {text}
                  </button>{:else if i === 4}<div
                    class={["load", { hot: Number(text) >= threshold }]}
                  >
                    <Sparkline label="CPU" values={history[row[0]]} />{text}%
                  </div>{:else if i === 3}{text} мс{:else}{text}{/if}{/snippet}
            </DataTable>
          {/if}
        </Workspace>
      {:else if screen === "Обзор"}<div class="paths">
          {#each cities.slice(1) as location}<Workspace title={location}>
              <RoutePath
                hops={servers
                  .filter((r) => r[1] === location)
                  .map((r) => ({
                    name: r[0],
                    role: r[2],
                    ms: Number(r[3]),
                    alert: Number(r[4]) >= threshold,
                  }))}
                onselect={inspect}
              />
            </Workspace>{/each}
        </div>
      {:else}<Workspace title="Нагрузка CPU">
          {#snippet actions()}<small>Последние 10 замеров</small>{/snippet}
          <LoadRanking
            {threshold}
            items={servers.map((r) => ({
              name: r[0],
              detail: r[1],
              values: history[r[0]],
            }))}
            onselect={inspect}
          />
          {#snippet inspector()}<SettingsRow
              title="Порог CPU"
              hint="Меняет подсветку и фильтр проблемных узлов."
            >
              <Range
                label="Проценты"
                min={20}
                max={100}
                bind:value={threshold}
              />
            </SettingsRow>{/snippet}
        </Workspace>{/if}
    </div>
    <div class="settings">
      <Tabs
        label="Настройки"
        value="profile"
        items={[
          { id: "profile", title: "Профиль", content: profile },
          { id: "events", title: "Журнал", content: events },
          { id: "controls", title: "Управление", content: controls },
        ]}
      />
    </div>
    <div class="library">
      <div id="catalog">
        <h2>Компоненты / {examples.length}</h2>
        <p>
          Все данные тестовые. Кнопки не проводят платежи и не меняют настройки
          серверов.
        </p>
        <Input
          label="Поиск по каталогу"
          placeholder="Тариф, нода, Button…"
          bind:value={query}
        />{#each groups as group}{#if filtered.some((e) => e.group === group)}<h3>
              {group}
            </h3>
            <nav>
              {#each filtered.filter((e) => e.group === group) as e}<a
                  href={"#" + e.id}
                >
                  {e.id}
                </a>{/each}
            </nav>{/if}{/each}{#if !filtered.length}<p role="status">
            Ничего не найдено
          </p>{/if}
      </div>
      <div class="specs">
        {#each filtered as e (e.id)}
          <section class="spec" id={e.id}>
            <div>
              <small>{e.group}</small>
              <h3>{e.id}</h3>
              <p>{e.note}</p>
              <a href="#catalog">↑ Каталог</a>
            </div>
            <div class="sample">
              <e.view />
              <details>
                <summary>Код Svelte</summary>
                <pre><code>{source(e.id)}</code></pre>
                <Button
                  variant="outline"
                  onclick={() => copy(source(e.id), e.id)}
                >
                  {copied === e.id
                    ? "Скопировано"
                    : copied === "error" + e.id
                      ? "Выдели код вручную"
                      : "Копировать"}
                </Button>
              </details>
            </div>
          </section>{/each}
      </div>
    </div>
    <section id="tokens">
      <h2>Токены / IRIS</h2>
      <pre><code>{`<html data-cx-glitch="${glitch}">`}</code></pre>
      <div class="colors">
        {#each palette as c}<div>
            <i style:background={c.hex}></i>--cx-{c.name}<br />{c.hex}
          </div>{/each}
      </div>
      <h3>Unbounded / Аа 01</h3>
      <p>IBM Plex Mono / Аа 01</p>
      <p>Срез угла — var(--cx-cut)</p>
    </section>
    <footer><a href="#top">К началу ↑</a></footer>
  </main>
</div>
{#snippet profile()}{#if deleted}<p role="status">Профиль удалён</p>
    <Button onclick={() => (deleted = false)}>Восстановить</Button>{:else}<Input
      label="Название профиля"
      bind:value={name}
      error={!name.trim() ? "Введите название" : undefined}
    />
    <div class="options">
      <Switch label="Автоподключение" /><Checkbox label="Запускать при входе" />
    </div>
    <Confirm
      trigger="Удалить профиль"
      title="Удалить профиль?"
      description="Изменится только демо."
      confirm="Удалить"
      onconfirm={() => (deleted = true)}
    />{/if}{/snippet}
{#snippet events()}<p>Нет событий</p>{/snippet}
{#snippet controls()}<div class="controls">
    <div>
      <Select
        label="Регион"
        options={["Варшава", "Амстердам"]}
        bind:value={
          () => city,
          (v) => {
            city = v;
            node = servers.find((r) => r[1] === v)?.[0] ?? "";
          }
        }
      /><Combobox
        label="Узел"
        options={servers.filter((r) => r[1] === city).map((r) => r[0])}
        bind:value={node}
      />
    </div>
    <div>
      <NumberField
        label="Попытки подключения"
        min={1}
        max={10}
        bind:value={attempts}
      /><Range label="Лимит трафика, ГБ" min={1} max={100} bind:value={limit} />
    </div>
    <RadioGroup
      label="Маршрут"
      options={["Авто", "Вручную"]}
      bind:value={mode}
    />
    <div>
      <Switch label="Резервный канал" bind:checked={backup} /><Drawer
        label="Сводка"
        title={city}
        text={`${mode} · ${node} · ${limit} ГБ · Попыток: ${attempts ?? "—"} · Резерв: ${backup ? "да" : "нет"}`}
      />
    </div>
  </div>{/snippet}
{#snippet card(row: string[])}<NodeCard
    name={row[0]}
    subtitle={`${row[1]} · ${row[2]}`}
    online
    load={Number(row[4])}
    latency={Number(row[3])}
    trend={history[row[0]]}
    {threshold}
  >
    {#snippet actions()}<span>{row[0].toLowerCase()}.15h1.ru</span><Drawer
        label="Подробнее"
        title={row[0]}
        text={`${row[1]} / ${row[2]}`}
      >
        <InfoField
          label="Адрес"
          value={`${row[0].toLowerCase()}.15h1.ru`}
        /><InfoField label="CPU" value={`${row[4]}%`} /><InfoField
          label="Задержка"
          value={`${row[3]} мс`}
        /><SettingsRow title="Порог CPU" hint="Для всех узлов в демо">
          <Range label="Проценты" min={20} max={100} bind:value={threshold} />
        </SettingsRow>
      </Drawer>{/snippet}
  </NodeCard>{/snippet}
