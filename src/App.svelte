<script lang="ts">
  import { Iris, Switch, Button, Input, Confirm, Tabs, Checkbox } from "./lib";
  let name = $state("Хельсинки"),
    deleted = $state(false),
    loading = $state(false),
    on = $state(true);
  function toggle() {
    loading = true;
    setTimeout(() => {
      on = !on;
      loading = false;
    }, 850);
  }
  import ButtonDemo from "./examples/Button.svelte";
  import InputDemo from "./examples/Input.svelte";
  import CheckboxDemo from "./examples/Checkbox.svelte";
  import SwitchDemo from "./examples/Switch.svelte";
  import ConfirmDemo from "./examples/Confirm.svelte";
  import TabsDemo from "./examples/Tabs.svelte";
  import IrisDemo from "./examples/Iris.svelte";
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
  const examples = [
    {
      id: "Button",
      view: ButtonDemo,
      note: "Основная, контурная и опасная кнопки. Попробуй сохранить.",
    },
    {
      id: "Input",
      view: InputDemo,
      note: "Очисти поле, чтобы увидеть ошибку.",
    },
    {
      id: "Checkbox",
      view: CheckboxDemo,
      note: "Выбор опции. Пробел меняет состояние.",
    },
    {
      id: "Switch",
      view: SwitchDemo,
      note: "Включение и выключение настройки.",
    },
    {
      id: "Confirm",
      view: ConfirmDemo,
      note: "Escape закрывает окно и возвращает фокус.",
    },
    { id: "Tabs", view: TabsDemo, note: "Переключай вкладки стрелками ← и →." },
    {
      id: "Iris",
      view: IrisDemo,
      note: "Три состояния знака. Глитч отключается при ограничении движения.",
    },
  ];
  let copied = $state("");
  async function copy(code: string, id: string) {
    try {
      await navigator.clipboard.writeText(code);
      copied = id;
    } catch {
      copied = "error" + id;
    }
  }
  const palette = [
    "bg",
    "panel",
    "fg",
    "muted",
    "line",
    "acid",
    "pink",
    "error",
  ].map((name) => ({
    name,
    hex: getComputedStyle(document.documentElement)
      .getPropertyValue("--cx-" + name)
      .trim(),
  }));
</script>

<header id="top">
  <strong>crystallix</strong>
  <nav>
    <a href="#catalog">Компоненты</a><a href="#tokens">Токены</a><a
      href="https://github.com/iamthelaughingsun/crystallix-ui"
    >
      GitHub ↗
    </a>
  </nav>
</header>
<main>
  <div class="intro">
    <section>
      <h1>IRIS<span>_</span></h1>
      <Iris state={loading ? "sync" : on ? "on" : "off"} />
      <div class="row">
        <Button onclick={toggle} {loading}>
          {on ? "Отключить" : "Подключить"}
        </Button><small>VPN / ДЕМО</small>
      </div>
    </section>
    <aside>
      <Tabs
        label="Настройки"
        value="profile"
        items={[
          { id: "profile", title: "Профиль", content: profile },
          { id: "events", title: "Журнал", content: events },
        ]}
      />
    </aside>
  </div>
  <div id="catalog">
    <h2>Компоненты</h2>
    <nav>
      {#each examples as e}<a href={"#" + e.id}>{e.id}</a>{/each}
    </nav>
  </div>
  {#each examples as e}
    <section class="spec" id={e.id}>
      <div>
        <h3>{e.id}</h3>
        <p>{e.note}</p>
      </div>
      <div class="sample">
        <e.view />
        <details>
          <summary>Код Svelte</summary>
          <pre><code>{source(e.id)}</code></pre>
          <Button variant="outline" onclick={() => copy(source(e.id), e.id)}>
            {copied === e.id
              ? "Скопировано"
              : copied === "error" + e.id
                ? "Выдели код вручную"
                : "Копировать"}
          </Button>
        </details>
      </div>
    </section>{/each}
  <section id="tokens">
    <h2>Токены IRIS</h2>
    <div class="colors">
      {#each palette as c}<div>
          <i style:background={c.hex}></i>--cx-{c.name}<br />{c.hex}
        </div>{/each}
    </div>
    <h3>Unbounded / Аа 01</h3>
    <p>IBM Plex Mono / Аа 01</p>
    <p>Срез угла — var(--cx-cut) · 12 px</p>
  </section>
  <footer><a href="#top">К началу ↑</a></footer>
</main>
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
