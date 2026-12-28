import { chromium } from "playwright";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
const b = await chromium.launch({ args: ["--no-sandbox"] });
try {
  for (const width of [1152, 360, 320]) {
    const p = await b.newPage({
      viewport: { width, height: 760 },
      reducedMotion: "reduce",
    });
    p.setDefaultTimeout(8000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(
      process.env.SHOWCASE_URL || pathToFileURL("demo/index.html").href,
    );
    await p.evaluate(() => document.fonts.ready);
    const board = p.locator("#workspace");
    assert.equal(await board.locator("[data-cx=metric]").count(), 3);
    await board.getByRole("button", { name: "Карточки" }).click();
    assert.equal(await board.locator("[data-cx=entity]").count(), 4);
    assert.equal(await board.locator("aside").count(), 0);
    if (width === 1152)
      assert.equal(
        await board
          .locator(".cards")
          .evaluate(
            (el) => new Set([...el.children].map((c) => c.offsetTop)).size,
          ),
        1,
      );
    await board.getByRole("button", { name: "Варшава", exact: false }).click();
    assert.equal(await board.locator("[data-cx=entity]").count(), 2);
    await board.getByRole("button", { name: "Все города" }).click();
    await board
      .locator("[data-cx=entity]")
      .first()
      .getByText("Подробнее")
      .click();
    await p.getByRole("dialog").getByText("Порог CPU").waitFor();
    await p.keyboard.press("Escape");
    await board.getByRole("button", { name: "Таблица" }).click();
    await board.getByRole("button", { name: "Обзор", exact: true }).click();
    assert.equal(await board.locator("[data-cx=route] button").count(), 4);
    await board.getByRole("button", { name: "Нагрузка", exact: true }).click();
    await board.locator("[data-cx=ranking] button").first().click();
    await board.getByText("delta.15h1.ru", { exact: true }).waitFor();
    const fieldStyles = (el) => {
      const c = getComputedStyle(el);
      return [
        c.borderColor,
        c.outlineStyle,
        c.boxShadow,
        c.borderRadius,
        c.borderWidth,
      ];
    };
    const search = p.locator("#catalog input");
    await search.click();
    const focused = await search.evaluate(fieldStyles);
    assert.deepEqual(focused.slice(0, 3), [
      "rgb(203, 255, 40)",
      "none",
      "none",
    ]);
    await p.locator("#Input input:enabled").fill("valid");
    for (const selector of [
      "#Input input:enabled",
      "#Textarea textarea",
      "#NumberField input",
      "#Combobox input",
    ]) {
      const field = p.locator(selector);
      await field.focus();
      assert.deepEqual(await field.evaluate(fieldStyles), focused, selector);
    }
    const invalid = p.locator("#Input input:enabled");
    const saved = await invalid.inputValue();
    await invalid.fill("");
    assert.equal(
      (await invalid.evaluate(fieldStyles))[0],
      "rgb(255, 122, 171)",
    );
    await invalid.fill(saved);
    await p.keyboard.press("Tab");
    for (const sel of [
      "#Select .cx-select",
      "#ServerPicker .cx-choice",
      "#NumberField .cx-step button",
    ]) {
      const el = p.locator(sel).first();
      await el.focus();
      assert.deepEqual(await el.evaluate(fieldStyles), focused, sel);
    }
    await p.evaluate(() => scrollTo(0, 0));
    const consoleTab = p.getByRole("tab", { name: "Управление", exact: true });
    assert.equal(await consoleTab.count(), 1);
    await consoleTab.click();
    const settings = p.locator(".settings");
    const plus = settings.locator(".cx-step button").last();
    await plus.hover();
    const styles = await plus.evaluate((el) => [
      getComputedStyle(el).boxShadow,
      getComputedStyle(el).borderLeftWidth,
    ]);
    assert.deepEqual(styles, ["none", "2px"]);
    assert.equal(
      await settings
        .locator("input:checked")
        .evaluate((el) => getComputedStyle(el, "::after").borderRadius),
      "50%",
    );
    await settings.locator(".cx-select").click();
    await p.getByRole("option", { name: "Амстердам" }).click();
    assert.match(await settings.innerText(), /Амстердам/);
    await p.getByRole("tab", { name: "Профиль", exact: true }).first().click();
    const role = (r) =>
      r === "switch"
        ? p.getByRole(r, { name: "Автоподключение" })
        : p.getByRole(r).first();
    const glitch = p.getByRole("switch", { name: "Глитчи" });
    assert.equal(await glitch.count(), 1);
    await glitch.click();
    assert.equal(await p.locator("[data-preset]").count(), 0);
    const motion = () =>
      p
        .locator(".intro .cx-eye .shard")
        .first()
        .evaluate((el) => getComputedStyle(el).animationName);
    assert.equal(await motion(), "none");
    await p.emulateMedia({ reducedMotion: "no-preference" });
    assert.notEqual(await motion(), "none");
    await p.reload();
    assert.equal(await glitch.getAttribute("aria-checked"), "true");
    await glitch.click();
    assert.equal(await motion(), "none");
    await p.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(await role("switch").count(), 1);
    assert.equal(await p.locator("select,datalist,input[list]").count(), 0);
    const selector = p.locator("#Select [role=combobox]");
    const list = p.getByRole("listbox");
    await selector.click();
    await list.waitFor();
    const anim = () =>
      list.evaluate((el) => getComputedStyle(el).animationName);
    assert.equal(await anim(), "none");
    await p.keyboard.press("ArrowDown");
    await p.keyboard.press("Enter");
    await list.waitFor({ state: "hidden" });
    assert.match(await selector.innerText(), /Германия/);
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await selector.click();
    await list.waitFor();
    assert.match(await anim(), /cx-/);
    await p.keyboard.press("Escape");
    await list.waitFor({ state: "hidden" });
    assert(await selector.evaluate((el) => el === document.activeElement));
    await p.emulateMedia({ reducedMotion: "reduce" });
    const combo = p.locator("#Combobox input");
    await combo.fill("Нид");
    await list.waitFor();
    assert.equal(await p.getByRole("option").count(), 1);
    await p.getByRole("option", { name: "Нидерланды" }).click();
    assert.equal(await combo.inputValue(), "Нидерланды");
    for (const id of ["RadioGroup", "Range", "NumberField"])
      assert.equal(
        await p
          .locator("#" + id + " input")
          .first()
          .evaluate((el) => getComputedStyle(el).appearance),
        "none",
      );
    await p.locator("#NumberField .cx-step button").last().click();
    assert.equal(await p.locator("#NumberField input").inputValue(), "4");
    await p.locator("#Range input").press("ArrowRight");
    assert.equal(await p.locator("#Range input").inputValue(), "4");
    assert(
      await p.evaluate(
        () =>
          getComputedStyle(document.documentElement).scrollbarColor !==
            "auto" ||
          getComputedStyle(document.documentElement, "::-webkit-scrollbar")
            .width === "10px",
      ),
    );
    await p.evaluate(() => scrollTo(0, 0));
    const dash = p.locator("#workspace");
    assert.equal(await dash.locator("tbody tr").count(), 4);
    await dash.getByRole("button", { name: "Проблемные" }).click();
    assert.equal(await dash.locator("tbody tr").count(), 1);
    await dash.getByRole("button", { name: "Все узлы" }).click();
    await dash.getByRole("button", { name: "Beta", exact: true }).click();
    await dash.getByText("beta.15h1.ru", { exact: true }).waitFor();
    await dash.getByRole("button", { name: "Gamma", exact: true }).click();
    assert.equal(
      await p.getByText("Нет событий", { exact: true }).isVisible(),
      false,
    );
    const density = p.getByRole("switch", { name: "Плотно" });
    const height = () =>
      dash
        .locator("tbody tr")
        .first()
        .evaluate((e) => e.clientHeight);
    const compact = await height();
    await density.click();
    assert((await height()) > compact);
    await density.click();
    await p.screenshot({ path: `iris-${width}.png`, fullPage: false });
    assert(await p.evaluate(() => document.body.scrollWidth <= innerWidth));
    await role("switch").press("Space");
    assert.equal(await role("switch").getAttribute("aria-checked"), "true");
    await role("checkbox").click();
    assert.equal(await role("checkbox").getAttribute("aria-checked"), "true");
    await p.getByLabel("Название профиля").fill("");
    await p.locator("[aria-invalid=true]").first().waitFor();
    await p.getByLabel("Название профиля").fill("Oslo");
    const open = p.getByText("Удалить профиль", { exact: true }).first();
    await open.click();
    await role("dialog").waitFor();
    await p.keyboard.press("Escape");
    await role("dialog").waitFor({ state: "hidden" });
    await p.waitForTimeout(100);
    assert(await open.evaluate((el) => el === document.activeElement));
    await role("tab").press("ArrowRight");
    await p.getByText("Нет событий", { exact: true }).waitFor();
    for (const component of [
      "CopyField",
      "Status",
      "Segmented",
      "Workspace",
      "RoutePath",
      "LoadRanking",
      "EntityCard",
      "InfoField",
      "SettingsRow",
      "FilterBar",
      "Sparkline",
      "Button",
      "Input",
      "Checkbox",
      "Switch",
      "Confirm",
      "Tabs",
      "Iris",
      "Select",
      "Combobox",
      "RadioGroup",
      "Range",
      "NumberField",
      "Textarea",
      "Accordion",
      "Popover",
      "Menu",
      "Tooltip",
      "Drawer",
      "Alert",
      "Skeleton",
      "Pagination",
      "DataTable",
      "NodeCard",
      "TrafficMeter",
      "TrafficChart",
      "DeviceList",
      "AccessKey",
      "ConnectionLog",
      "ServerPicker",
      "Expiry",
      "PriceCard",
      "BillingPeriod",
      "PromoCode",
      "OrderSummary",
      "PaymentMethod",
      "PaymentStatus",
      "Invoice",
      "Balance",
      "SalesChart",
      "Metric",
      "ReferralLink",
      "SubscriptionCard",
    ]) {
      const block = p.locator("#" + component);
      assert.equal(await block.count(), 1);
      await block.locator("details > summary").last().click();
      assert(
        (await block.locator("pre").innerText()).includes("<" + component),
      );
    }
    await p.locator("#Iris").getByText("sync", { exact: true }).click();
    await p.locator("#Iris .cx-eye[data-state=sync]").waitFor();
    await p.locator("#Confirm button").first().click();
    await p.getByRole("button", { name: "Сбросить", exact: true }).click();
    await p.getByText("Настройки сброшены", { exact: true }).waitFor();
    assert(await p.evaluate(() => document.body.scrollWidth <= innerWidth));

    const grid = p.locator("#DataTable");
    await grid.getByRole("button", { name: /Дней/ }).click();
    assert.equal(await grid.locator("tbody td").first().innerText(), "luna");
    for (const [mode, message] of [
      ["Сбой", "Нет соединения"],
      ["Пусто", "Нет данных"],
      ["Загрузка", "Загрузка…"],
    ]) {
      await grid.getByRole("button", { name: mode, exact: true }).click();
      await grid.getByText(message, { exact: true }).waitFor();
    }
    await grid.getByRole("button", { name: "Данные", exact: true }).click();
    const secret = p.locator("#CopyField .cx-row");
    assert(!(await secret.innerText()).includes("demo-token"));
    await secret.getByText("Показать").click();
    assert((await secret.innerText()).includes("demo-token"));
    await p.locator("#DataTable input").fill("zzzz");
    await p
      .locator("#DataTable")
      .getByText("Нет совпадений", { exact: true })
      .waitFor();
    await p.locator("#PromoCode input").fill("IRIS");
    await p.locator("#PromoCode button").first().click();
    await p.locator("#PromoCode output").filter({ hasText: "20%" }).waitFor();
    await p.locator("#Drawer button").first().click();
    await role("dialog").waitFor();
    await p.keyboard.press("Escape");
    await role("dialog").waitFor({ state: "hidden" });
    await p.locator("#Pagination .cx-row button").last().click();
    assert.match(await p.locator("#Pagination output").innerText(), /2/);
    await p.locator("#DeviceList .cx-row button").first().click();
    await role("dialog").getByText("Отключить", { exact: true }).click();
    assert.equal(await p.locator("#DeviceList .cx-row button").count(), 1);
    await p.locator("#SalesChart .cx-chart button").last().click();
    assert.match(await p.locator("#SalesChart output").innerText(), /5900/);
    await p.locator("#ServerPicker .cx-choice").nth(1).click();
    assert.equal(
      await p
        .locator("#ServerPicker .cx-choice")
        .nth(1)
        .getAttribute("aria-pressed"),
      "true",
    );
    await p.locator("#catalog input").fill("PromoCode");
    assert.equal(await p.locator(".spec").count(), 1);
    await p.locator("#catalog input").fill("");
    assert.equal(await p.locator(".spec").count(), 53);
    assert.deepEqual(errors, []);
    console.log(width, "PASS");
  }
} finally {
  await b.close();
}
