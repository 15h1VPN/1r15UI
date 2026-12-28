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
    assert.equal(await p.locator(".spec").count(), 47);
    assert.deepEqual(errors, []);
    console.log(width, "PASS");
  }
} finally {
  await b.close();
}
