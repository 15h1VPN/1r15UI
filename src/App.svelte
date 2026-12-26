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
</script>

<header><strong>crystallix</strong>IRIS UI / 0.1</header>
<main>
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
