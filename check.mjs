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
    p.setDefaultTimeout(2000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(pathToFileURL("demo/index.html").href);
    await p.evaluate(() => document.fonts.ready);
    const role = (r) => p.getByRole(r).first();
    assert.equal(await role("switch").count(), 1);
    await p.screenshot({ path: `iris-${width}.png`, fullPage: true });
    assert(await p.evaluate(() => document.body.scrollWidth <= innerWidth));
    await role("switch").press("Space");
    assert.equal(await role("switch").getAttribute("aria-checked"), "true");
    await role("checkbox").click();
    assert.equal(await role("checkbox").getAttribute("aria-checked"), "true");
    await role("textbox").fill("");
    await p.locator("[aria-invalid=true]").first().waitFor();
    await role("textbox").fill("Oslo");
    const open = p.getByText("Удалить профиль", { exact: true }).first();
    await open.click();
    await role("dialog").waitFor();
    await p.keyboard.press("Escape");
    await role("dialog").waitFor({ state: "hidden" });
    await p.waitForTimeout(100);
    assert(await open.evaluate((el) => el === document.activeElement));
    await role("tab").press("ArrowRight");
    await p.getByText("Нет событий", { exact: true }).waitFor();
    assert.deepEqual(errors, []);
    console.log(width, "PASS");
  }
} finally {
  await b.close();
}
